<?php

namespace Tests\Feature;

use App\Models\SchoolGroup;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TeacherWorkspaceTest extends TestCase
{
    use RefreshDatabase;

    public function test_overview_calculates_only_own_school_statistics_and_actual_practice_results(): void
    {
        $school = SchoolGroup::factory()->create();
        $teacher = User::factory()->create(['is_teacher' => true, 'school_group_id' => $school->id]);
        User::factory()->create(['school_group_id' => $school->id, 'completed_adventure_chapters' => 0]);
        $learning = User::factory()->create(['school_group_id' => $school->id, 'completed_adventure_chapters' => 3, 'last_login_at' => now(), 'practice_score' => 100]);
        $ready = User::factory()->create(['school_group_id' => $school->id, 'completed_adventure_chapters' => 5, 'last_login_at' => now()->subDays(8)]);
        $certified = User::factory()->create(['school_group_id' => $school->id, 'completed_adventure_chapters' => 5, 'certification_completed_at' => now(), 'last_login_at' => now()]);
        $other = User::factory()->create(['name' => 'Outside School Student', 'school_group_id' => SchoolGroup::factory()->create()->id, 'completed_adventure_chapters' => 5, 'certification_completed_at' => now()]);
        User::factory()->admin()->create(['name' => 'Hidden School Admin', 'school_group_id' => $school->id]);
        User::factory()->create(['name' => 'Hidden Colleague', 'is_teacher' => true, 'school_group_id' => $school->id]);
        $this->practice($learning, 'one', 100);
        $this->practice($learning, 'two', 0);
        $this->practice($ready, 'three', 90);
        $this->practice($certified, 'four', 10);
        $this->practice($other, 'outside', 0);

        $this->actingAs($teacher)->get(route('teacher.dashboard'))->assertOk()
            ->assertViewHas('totalStudents', 4)->assertViewHas('completedStudents', 2)
            ->assertViewHas('certifiedStudents', 1)->assertViewHas('notStartedStudents', 1)
            ->assertViewHas('readyForCertification', 1)->assertViewHas('neverLoggedIn', 1)
            ->assertViewHas('recentLogins', 2)->assertViewHas('averageProgress', 65)
            ->assertViewHas('practiceAverage', fn ($average): bool => (float) $average === 50.0)
            ->assertViewHas('chapterDistribution', [1, 0, 0, 1, 0, 2])
            ->assertDontSeeText('Outside School Student')->assertDontSeeText('Hidden School Admin')->assertDontSeeText('Hidden Colleague');
    }

    public function test_search_filters_and_exports_cannot_escape_the_school_scope(): void
    {
        $school = SchoolGroup::factory()->create();
        $teacher = User::factory()->create(['is_teacher' => true, 'school_group_id' => $school->id]);
        $own = User::factory()->create(['name' => 'Siti Siap Ujian', 'school_group_id' => $school->id, 'completed_adventure_chapters' => 5]);
        User::factory()->create(['name' => 'Budi Baru', 'school_group_id' => $school->id]);
        $outside = User::factory()->create(['name' => 'Siti Sekolah Lain', 'school_group_id' => SchoolGroup::factory()->create()->id, 'completed_adventure_chapters' => 5]);
        $this->actingAs($teacher)->get(route('teacher.students.index', ['q' => 'Siti', 'progress' => 'ready_certification']))
            ->assertOk()->assertViewHas('students', fn ($students): bool => $students->pluck('id')->all() === [$own->id])
            ->assertSeeText('Siti Siap Ujian')->assertDontSeeText('Budi Baru')->assertDontSeeText('Siti Sekolah Lain');
        $this->get(route('teacher.students.index', ['q' => $outside->email]))->assertOk()
            ->assertViewHas('students', fn ($students): bool => $students->total() === 0);
        $csv = $this->get(route('teacher.students.export', ['progress' => 'ready_certification']))->assertOk()->streamedContent();
        $this->assertStringContainsString('Siti Siap Ujian', $csv);
        $this->assertStringNotContainsString('Siti Sekolah Lain', $csv);
        $this->assertStringNotContainsString('Budi Baru', $csv);
    }

    public function test_details_show_only_authorized_student_and_their_own_attempts(): void
    {
        $school = SchoolGroup::factory()->create();
        $teacher = User::factory()->create(['is_teacher' => true, 'school_group_id' => $school->id]);
        $student = User::factory()->create(['school_group_id' => $school->id]);
        $outside = User::factory()->create(['school_group_id' => SchoolGroup::factory()->create()->id]);
        $this->practice($student, 'own-one', 100);
        $this->practice($student, 'own-two', 50);
        $this->practice($outside, 'other', 0);
        $this->actingAs($teacher)->get(route('teacher.students.show', $student))->assertOk()
            ->assertViewHas('practiceCount', 2)
            ->assertViewHas('practiceAverage', fn ($average): bool => (float) $average === 75.0)
            ->assertViewHas('recentAttempts', fn ($attempts): bool => $attempts->pluck('user_id')->unique()->all() === [$student->id]);
        $this->get(route('teacher.students.show', $outside))->assertNotFound();
        $this->get(route('teacher.students.show', $teacher))->assertNotFound();
    }

    public function test_export_neutralizes_spreadsheet_formulas(): void
    {
        $school = SchoolGroup::factory()->create();
        $teacher = User::factory()->create(['is_teacher' => true, 'school_group_id' => $school->id]);
        User::factory()->create(['name' => '=2+3', 'school_group_id' => $school->id]);
        User::factory()->create(['name' => '  @SUM(A1)', 'school_group_id' => $school->id]);
        $csv = $this->actingAs($teacher)->get(route('teacher.students.export'))->assertOk()->streamedContent();
        $this->assertStringContainsString("'=2+3", $csv);
        $this->assertStringContainsString("'  @SUM(A1)", $csv);
    }

    public function test_export_includes_students_beyond_the_first_batch(): void
    {
        $school = SchoolGroup::factory()->create();
        $teacher = User::factory()->create(['is_teacher' => true, 'school_group_id' => $school->id]);
        User::factory()->count(205)->create(['school_group_id' => $school->id, 'name' => 'Siswa Rekap']);

        $csv = $this->actingAs($teacher)->get(route('teacher.students.export'))->assertOk()->streamedContent();

        $this->assertCount(206, preg_split('/\r\n|\n|\r/', trim($csv)));
    }

    public function test_non_teachers_cannot_access_any_teacher_workspace_page(): void
    {
        $student = User::factory()->create();
        $routes = ['teacher.dashboard', 'teacher.students.index', 'teacher.students.export', 'teacher.students.show'];
        foreach ($routes as $route) {
            $parameters = $route === 'teacher.students.show' ? ['student' => $student] : [];
            $this->get(route($route, $parameters))->assertRedirect(route('login'));
        }
        $this->actingAs($student);
        foreach ($routes as $route) {
            $parameters = $route === 'teacher.students.show' ? ['student' => $student] : [];
            $this->get(route($route, $parameters))->assertForbidden();
        }
        $unassigned = User::factory()->create(['is_teacher' => true, 'school_group_id' => null]);
        $this->actingAs($unassigned)->get(route('teacher.dashboard'))->assertForbidden();
    }

    public function test_pagination_keeps_filters_and_empty_school_has_onboarding(): void
    {
        $school = SchoolGroup::factory()->create();
        $teacher = User::factory()->create(['is_teacher' => true, 'school_group_id' => $school->id]);
        $this->actingAs($teacher)->get(route('teacher.dashboard'))->assertOk()->assertSeeText('Yuk, sambut siswa pertamamu.');
        User::factory()->count(17)->create(['school_group_id' => $school->id, 'name' => 'Siswa Baru']);
        $this->get(route('teacher.students.index', ['q' => 'Siswa', 'progress' => 'not_started', 'page' => 2]))
            ->assertOk()->assertViewHas('students', fn ($students): bool => $students->total() === 17 && $students->count() === 2 && str_contains($students->previousPageUrl(), 'q=Siswa'));
        $this->getJson(route('teacher.students.index', ['progress' => 'invalid']))->assertUnprocessable();
    }

    private function practice(User $student, string $id, int $score): void
    {
        $student->practiceAttempts()->create(['attempt_id' => $id, 'scenario_type' => 'identity', 'score' => $score, 'passed' => $score === 100]);
    }
}
