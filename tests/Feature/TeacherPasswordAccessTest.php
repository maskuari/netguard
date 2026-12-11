<?php

namespace Tests\Feature;

use App\Models\SchoolGroup;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class TeacherPasswordAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_new_teacher_password_is_encrypted_and_requires_admin_reverification(): void
    {
        $admin = User::factory()->admin()->create(['password' => 'AdminSecret123!']);
        $school = SchoolGroup::factory()->create();
        $this->actingAs($admin)->post(route('admin.teachers.store'), [
            'name' => 'Bu Guru', 'email' => 'guru@example.com', 'gender' => 'wanita',
            'school_group_id' => $school->id, 'password' => 'TeacherSecret123!',
            'password_confirmation' => 'TeacherSecret123!',
        ])->assertRedirect(route('admin.teachers.index'))
            ->assertSessionHas('new_teacher_credentials', ['email' => 'guru@example.com']);

        $teacher = User::where('email', 'guru@example.com')->firstOrFail();
        $encrypted = DB::table('users')->where('id', $teacher->id)->value('teacher_login_password');
        $this->assertNotSame('TeacherSecret123!', $encrypted);
        $this->assertStringNotContainsString('TeacherSecret123!', $encrypted);
        $this->assertSame('TeacherSecret123!', $teacher->teacher_login_password);
        $this->assertArrayNotHasKey('teacher_login_password', $teacher->toArray());
        $this->get(route('admin.teachers.index'))->assertOk()->assertDontSee('TeacherSecret123!');

        $url = route('admin.teachers.password.show', $teacher);
        $this->postJson($url, ['current_password' => 'wrong'])->assertUnprocessable()->assertJsonValidationErrors('current_password');
        $this->postJson($url, ['current_password' => 'AdminSecret123!'])->assertOk()
            ->assertExactJson(['password' => 'TeacherSecret123!'])->assertHeader('Cache-Control', 'no-store, private');
        $this->postJson($url)->assertUnprocessable()->assertJsonValidationErrors('current_password');
        $this->assertDatabaseCount('admin_activity_logs', 0);
    }

    public function test_students_teachers_and_guests_cannot_reveal_passwords(): void
    {
        $teacher = User::factory()->create(['is_teacher' => true]);
        $url = route('admin.teachers.password.show', $teacher);
        $this->postJson($url, ['current_password' => 'password'])->assertUnauthorized();
        $this->actingAs(User::factory()->create())->postJson($url, ['current_password' => 'password'])->assertForbidden();
        $this->actingAs($teacher)->postJson($url, ['current_password' => 'password'])->assertForbidden();
    }

    public function test_other_account_types_cannot_be_targeted(): void
    {
        $admin = User::factory()->admin()->create();
        $student = User::factory()->create();
        $this->actingAs($admin)->postJson(route('admin.teachers.password.show', $student), ['current_password' => 'password'])->assertNotFound();
        $this->postJson(route('admin.teachers.password.show', $admin), ['current_password' => 'password'])->assertNotFound();
    }

    public function test_old_teacher_password_cannot_be_recovered_or_silently_changed(): void
    {
        $admin = User::factory()->admin()->create(['password' => 'AdminSecret123!']);
        $teacher = User::factory()->create(['is_teacher' => true]);
        $hash = $teacher->password;
        $this->actingAs($admin)->postJson(route('admin.teachers.password.show', $teacher), ['current_password' => 'AdminSecret123!'])
            ->assertConflict()->assertJsonMissingPath('password');
        $this->assertSame($hash, $teacher->fresh()->password);
    }

    public function test_outdated_encrypted_password_is_not_disclosed(): void
    {
        $admin = User::factory()->admin()->create(['password' => 'AdminSecret123!']);
        $teacher = User::factory()->create(['is_teacher' => true, 'password' => 'NewSecret123!', 'teacher_login_password' => 'OldSecret123!']);
        $this->actingAs($admin)->postJson(route('admin.teachers.password.show', $teacher), ['current_password' => 'AdminSecret123!'])
            ->assertConflict()->assertJsonMissingPath('password');
    }

    public function test_password_verification_attempts_are_limited(): void
    {
        $admin = User::factory()->admin()->create();
        $teacher = User::factory()->create(['is_teacher' => true]);
        $this->actingAs($admin);
        for ($attempt = 0; $attempt < 5; $attempt++) {
            $this->postJson(route('admin.teachers.password.show', $teacher), ['current_password' => 'wrong'])->assertUnprocessable();
        }
        $this->postJson(route('admin.teachers.password.show', $teacher), ['current_password' => 'wrong'])->assertTooManyRequests();
    }
}
