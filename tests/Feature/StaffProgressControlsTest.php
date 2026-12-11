<?php

namespace Tests\Feature;

use App\Models\CertificationAttempt;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StaffProgressControlsTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_and_teacher_default_to_full_progress_and_can_open_all_features(): void
    {
        foreach (['is_admin', 'is_teacher'] as $role) {
            $staff = User::factory()->create([$role => true]);
            $this->actingAs($staff)->get(route('profile'))->assertOk()->assertSee('data-staff-progress', false)
                ->assertViewHas('practiceAverage', 100);
            $staff->refresh();
            $this->assertSame(5, $staff->completedAdventureChapters());
            $this->assertSame(100, $staff->practice_score);
            $this->assertSame(100, $staff->certification_score);
            $this->assertTrue($staff->isCertificationCompleted());
            $this->get(route('chapter.five'))->assertOk();
            $this->followingRedirects()->get(route('practice'))->assertOk();
            $this->followingRedirects()->get(route('certification'))->assertOk();
            $this->get(route('certification.certificate'))->assertOk();
        }
    }

    public function test_staff_can_reset_and_restore_full_progress_without_refresh_overriding_their_choice(): void
    {
        foreach (['is_admin', 'is_teacher'] as $role) {
            $staff = User::factory()->create([$role => true]);
            $this->actingAs($staff)->get(route('profile'))->assertOk();
            $staff->practiceAttempts()->create(['attempt_id' => 'attempt-'.$staff->id, 'scenario_type' => 'identity', 'score' => 80, 'passed' => true]);
            CertificationAttempt::create(['user_id' => $staff->id, 'attempt_id' => 'certificate-'.$staff->id, 'scenario' => []]);
            $this->postJson(route('profile.reset-progress'))->assertOk();
            $staff->refresh();
            $this->assertSame(0, $staff->completedAdventureChapters());
            $this->assertNull($staff->practice_score);
            $this->assertFalse($staff->isCertificationCompleted());
            $this->assertSame(0, $staff->practiceAttempts()->count());
            $this->assertSame(0, CertificationAttempt::where('user_id', $staff->id)->count());
            $this->get(route('profile'))->assertOk();
            $this->assertSame(0, $staff->fresh()->completedAdventureChapters());
            $this->get(route('chapter.two'))->assertRedirect(route('adventure'));
            $this->get(route('certification.certificate'))->assertRedirect(route('homepage'));

            $this->postJson(route('profile.staff-progress'), ['mode' => 'complete'])->assertOk();
            $this->get(route('profile'))->assertOk();
            $this->assertSame(5, $staff->fresh()->completedAdventureChapters());
            $this->assertSame(100, $staff->fresh()->certification_score);
            $this->get(route('certification.certificate'))->assertOk();
        }
    }

    public function test_admin_can_choose_how_many_chapters_are_open(): void
    {
        $admin = User::factory()->admin()->create();
        $student = User::factory()->create();
        $chapterRoutes = [1 => 'chapter.one', 2 => 'chapter.two', 3 => 'chapter.three', 4 => 'chapter.four', 5 => 'chapter.five'];
        $this->actingAs($admin);

        foreach (range(1, 5) as $chapter) {
            $this->postJson(route('profile.staff-progress'), ['mode' => 'chapters', 'open_chapters' => $chapter, 'user_id' => $student->id])->assertOk();
            $this->get(route($chapterRoutes[$chapter]))->assertOk();
            if ($chapter < 5) {
                $this->get(route($chapterRoutes[$chapter + 1]))->assertRedirect(route('adventure'));
            }
            $this->get(route('profile'))->assertOk();
            $this->assertSame($chapter - 1, $admin->fresh()->completedAdventureChapters());
            $this->assertNull($admin->fresh()->certification_completed_at);
        }

        $this->assertSame(0, $student->fresh()->completedAdventureChapters());
    }

    public function test_teacher_cannot_choose_partial_chapters_and_students_cannot_use_staff_controls(): void
    {
        $this->postJson(route('profile.staff-progress'), ['mode' => 'complete'])->assertUnauthorized();
        $teacher = User::factory()->create(['is_teacher' => true]);
        $this->actingAs($teacher)->postJson(route('profile.staff-progress'), ['mode' => 'chapters', 'open_chapters' => 2])->assertForbidden();
        $this->get(route('profile'))->assertOk()->assertDontSee('name="open_chapters"', false);
        $student = User::factory()->create();
        $this->actingAs($student)->postJson(route('profile.staff-progress'), ['mode' => 'complete'])->assertForbidden();
        $this->get(route('profile'))->assertOk()->assertDontSee('data-staff-progress', false);
        $this->assertSame(0, $student->fresh()->completedAdventureChapters());
    }

    public function test_invalid_admin_settings_do_not_change_progress(): void
    {
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin)->postJson(route('profile.staff-progress'), ['mode' => 'chapters', 'open_chapters' => 6])
            ->assertUnprocessable()->assertJsonValidationErrors('open_chapters');
        $this->postJson(route('profile.staff-progress'), ['mode' => 'chapters'])->assertUnprocessable();
        $this->postJson(route('profile.staff-progress'), ['mode' => 'other'])->assertUnprocessable();
        $this->assertSame(5, $admin->fresh()->completedAdventureChapters());
    }
}
