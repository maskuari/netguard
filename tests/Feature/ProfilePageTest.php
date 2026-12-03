<?php

namespace Tests\Feature;

use App\Models\PracticeAttempt;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProfilePageTest extends TestCase
{
    use RefreshDatabase;

    public function test_profile_shows_learning_stats_certification_status_and_settings(): void
    {
        $student = User::factory()->create(['completed_adventure_chapters' => 5]);
        $student->practiceAttempts()->createMany([
            ['attempt_id' => 'attempt-one', 'scenario_type' => 'identity', 'score' => 100, 'passed' => true],
            ['attempt_id' => 'attempt-two', 'scenario_type' => 'dns', 'score' => 0, 'passed' => false],
        ]);
        $student->forceFill(['certification_completed_at' => now()])->save();

        $this->actingAs($student)->get(route('profile'))
            ->assertOk()
            ->assertSeeText($student->name)
            ->assertSeeText('100%')
            ->assertSeeText('50')
            ->assertSeeText('Certification selesai')
            ->assertSee(route('certification.certificate'), false)
            ->assertSee('data-music-toggle', false)
            ->assertSee('data-reset-progress', false)
            ->assertDontSeeText('Musik dan progres');
    }

    public function test_profile_can_update_identity_used_for_certificate(): void
    {
        $student = User::factory()->create(['completed_adventure_chapters' => 5]);
        $student->forceFill(['certification_completed_at' => now()])->save();

        $this->actingAs($student)->put(route('profile.update'), [
            'name' => 'Nama Sertifikat Baru',
            'email' => 'new-name@example.test',
            'gender' => 'wanita',
        ])->assertRedirect();

        $this->assertSame('Nama Sertifikat Baru', $student->fresh()->name);
        $this->get(route('certification.certificate'))->assertOk()->assertSeeText('Nama Sertifikat Baru');
    }

    public function test_reset_progress_clears_adventure_practice_and_certification_results(): void
    {
        $student = User::factory()->create([
            'completed_adventure_chapters' => 5,
            'practice_score' => 100,
            'certification_score' => 100,
            'certification_completed_at' => now(),
        ]);
        $student->practiceAttempts()->create([
            'attempt_id' => 'attempt-one',
            'scenario_type' => 'identity',
            'score' => 100,
            'passed' => true,
        ]);

        $this->actingAs($student)->postJson(route('profile.reset-progress'))
            ->assertOk()
            ->assertJsonPath('redirect', route('adventure'));

        $this->assertSame(0, $student->fresh()->completedAdventureChapters());
        $this->assertNull($student->fresh()->certification_score);
        $this->assertNull($student->fresh()->certification_completed_at);
        $this->assertSame(0, PracticeAttempt::query()->where('user_id', $student->id)->count());
    }

    public function test_settings_open_as_an_overlay_from_home_and_chapter_pages(): void
    {
        $student = User::factory()->create();

        $this->actingAs($student)->get(route('homepage'))
            ->assertOk()
            ->assertSee('data-open-settings', false)
            ->assertSee('id="game-settings-dialog"', false)
            ->assertSee('data-reset-progress', false);

        $this->get(route('chapter.one'))
            ->assertOk()
            ->assertSee('data-open-settings', false)
            ->assertSee('id="game-settings-dialog"', false);
    }
}
