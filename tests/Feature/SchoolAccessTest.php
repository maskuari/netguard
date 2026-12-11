<?php

namespace Tests\Feature;

use App\Models\SchoolGroup;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SchoolAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_creates_school_token_and_teacher(): void
    {
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin)->post(route('admin.schools.store'), [
            'name' => 'SMKN 1 Amuntai', 'token' => 'smkn1-amuntai',
        ])->assertRedirect(route('admin.schools.index'));

        $group = SchoolGroup::query()->firstOrFail();
        $this->assertSame('SMKN1-AMUNTAI', $group->token);
        $this->actingAs($admin)->post(route('admin.teachers.store'), [
            'name' => 'Bu Guru', 'email' => 'guru@example.com', 'gender' => 'wanita',
            'school_group_id' => $group->id, 'password' => 'Password123!', 'password_confirmation' => 'Password123!',
        ])->assertRedirect(route('admin.teachers.index'))
            ->assertSessionHas('new_teacher_credentials', [
                'email' => 'guru@example.com',
            ]);

        $teacher = User::query()->where('email', 'guru@example.com')->firstOrFail();
        $this->assertTrue($teacher->isTeacher());
        $this->assertSame($group->id, $teacher->school_group_id);
        $this->get(route('admin.teachers.index'))->assertOk()
            ->assertSeeText('Bu Guru')->assertSeeText('guru@example.com')->assertSeeText('SMKN 1 Amuntai');
        $this->get(route('admin.schools.index'))->assertOk()->assertSeeText('SMKN1-AMUNTAI');
        $this->actingAs($teacher)->get(route('teacher.dashboard'))->assertOk();
        $this->actingAs($teacher)->get(route('admin.dashboard'))->assertForbidden();
        $this->post(route('logout'));
        $this->post(route('login.attempt'), [
            'email' => 'guru@example.com', 'password' => 'Password123!',
        ])->assertRedirect(route('teacher.dashboard'));
    }

    public function test_registration_token_limits_teacher_view_to_their_school(): void
    {
        $first = SchoolGroup::factory()->create(['name' => 'SMKN 1 Amuntai', 'token' => 'AMUNTAI']);
        $second = SchoolGroup::factory()->create(['name' => 'Sekolah Lain', 'token' => 'LAIN']);
        $teacher = User::factory()->create(['is_teacher' => true, 'school_group_id' => $first->id]);

        $this->post(route('register.store'), [
            'name' => 'Siswa Amuntai', 'email' => 'amuntai@example.com', 'gender' => 'pria',
            'school_token' => ' amuntai ', 'password' => 'Password123!', 'password_confirmation' => 'Password123!',
        ])->assertRedirect(route('login'));
        $this->assertDatabaseHas('users', ['email' => 'amuntai@example.com', 'school_group_id' => $first->id]);

        User::factory()->create(['name' => 'Siswa Sekolah Lain', 'school_group_id' => $second->id]);
        User::factory()->create(['name' => 'Siswa Tanpa Token', 'school_group_id' => null]);

        $this->actingAs($teacher)->get(route('teacher.dashboard'))
            ->assertOk()->assertSeeText('Siswa Amuntai')->assertDontSeeText('Siswa Sekolah Lain')->assertDontSeeText('Siswa Tanpa Token');
    }

    public function test_invalid_token_is_rejected_and_token_is_optional(): void
    {
        $attributes = [
            'name' => 'Siswa Baru', 'email' => 'baru@example.com', 'gender' => 'pria',
            'password' => 'Password123!', 'password_confirmation' => 'Password123!',
        ];

        $this->post(route('register.store'), [...$attributes, 'school_token' => 'SALAH'])->assertSessionHasErrors('school_token');
        $this->assertDatabaseCount('users', 0);

        $this->post(route('register.store'), $attributes)->assertRedirect(route('login'));
        $this->assertDatabaseHas('users', ['email' => 'baru@example.com', 'school_group_id' => null]);
    }
}
