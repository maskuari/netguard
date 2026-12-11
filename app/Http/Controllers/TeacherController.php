<?php

namespace App\Http\Controllers;

use App\Models\PracticeAttempt;
use App\Models\User;
use Illuminate\Contracts\View\View;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\StreamedResponse;

class TeacherController extends Controller
{
    public function index(Request $request): View
    {
        $teacher = $this->teacher($request);
        $students = $this->studentsFor($teacher);
        $total = (clone $students)->count();
        $distribution = (clone $students)->selectRaw('completed_adventure_chapters, COUNT(*) AS total')
            ->groupBy('completed_adventure_chapters')->pluck('total', 'completed_adventure_chapters');
        $chapterDistribution = [];
        for ($chapter = 0; $chapter <= User::ADVENTURE_CHAPTER_COUNT; $chapter++) {
            $chapterDistribution[$chapter] = (int) ($distribution[$chapter] ?? 0);
        }

        return view('teacher-dashboard', [
            'teacher' => $teacher,
            'students' => (clone $students)->withCount('practiceAttempts')->latest()->limit(5)->get(),
            'totalStudents' => $total,
            'completedStudents' => (clone $students)->where('completed_adventure_chapters', 5)->count(),
            'certifiedStudents' => (clone $students)->whereNotNull('certification_completed_at')->count(),
            'notStartedStudents' => (clone $students)->where('completed_adventure_chapters', 0)->count(),
            'readyForCertification' => (clone $students)->where('completed_adventure_chapters', 5)->whereNull('certification_completed_at')->count(),
            'neverLoggedIn' => (clone $students)->whereNull('last_login_at')->count(),
            'recentLogins' => (clone $students)->where('last_login_at', '>=', now()->subDays(7))->count(),
            'averageProgress' => (int) round(((clone $students)->avg('completed_adventure_chapters') ?? 0) * 20),
            'chapterDistribution' => $chapterDistribution,
            'practiceAverage' => PracticeAttempt::query()->whereIn('user_id', (clone $students)->select('id'))->avg('score'),
        ]);
    }

    public function students(Request $request): View
    {
        $teacher = $this->teacher($request);
        $filters = $this->filters($request);

        return view('teacher-students', [
            'teacher' => $teacher,
            'filters' => $filters,
            'students' => $this->filteredStudents($teacher, $filters)->withCount('practiceAttempts')
                ->withAvg('practiceAttempts', 'score')->paginate(15)->withQueryString(),
        ]);
    }

    public function show(Request $request, User $student): View
    {
        $teacher = $this->teacher($request);
        abort_unless($student->school_group_id === $teacher->school_group_id && ! $student->is_admin && ! $student->is_teacher, 404);

        return view('teacher-student', [
            'teacher' => $teacher,
            'student' => $student,
            'practiceAverage' => $student->practiceAttempts()->avg('score'),
            'practiceCount' => $student->practiceAttempts()->count(),
            'recentAttempts' => $student->practiceAttempts()->latest('id')->limit(10)->get(),
        ]);
    }

    public function export(Request $request): StreamedResponse
    {
        $teacher = $this->teacher($request);
        $students = $this->filteredStudents($teacher, $this->filters($request))
            ->withCount('practiceAttempts')->withAvg('practiceAttempts', 'score');

        return response()->streamDownload(function () use ($students): void {
            $stream = fopen('php://output', 'w');
            fwrite($stream, "\xEF\xBB\xBF");
            fputcsv($stream, ['Nama siswa', 'Email', 'Chapter selesai', 'Progres (%)', 'Jumlah latihan', 'Rata-rata Practice', 'Certification selesai', 'Nilai Certification', 'Login terakhir'], escape: '');
            foreach ($students->lazy(200) as $student) {
                $values = [
                    $student->name, $student->email, (string) $student->completedAdventureChapters(),
                    (string) $student->adventureProgressPercentage(), (string) $student->practice_attempts_count,
                    $student->practice_attempts_avg_score === null ? '' : number_format($student->practice_attempts_avg_score, 1, '.', ''),
                    $student->isCertificationCompleted() ? 'Sudah' : 'Belum',
                    $student->certification_score === null ? '' : (string) $student->certification_score,
                    $student->last_login_at?->format('Y-m-d H:i:s') ?? '',
                ];
                fputcsv($stream, array_map(fn (string $value): string => preg_match('/^[\t\r\n]|^\s*[=+@-]/u', $value) ? "'".$value : $value, $values), escape: '');
            }
            fclose($stream);
        }, 'rekap-siswa-'.now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8', 'Cache-Control' => 'no-store, private']);
    }

    private function teacher(Request $request): User
    {
        $teacher = $request->user();
        abort_unless($teacher?->isTeacher() && $teacher->is_active && $teacher->school_group_id, 403);

        return $teacher->load('schoolGroup');
    }

    /** @return Builder<User> */
    private function studentsFor(User $teacher): Builder
    {
        return User::query()->where('school_group_id', $teacher->school_group_id)
            ->where('is_admin', false)->where('is_teacher', false);
    }

    /** @return array{q: string, progress: string, sort: string} */
    private function filters(Request $request): array
    {
        $attributes = $request->validate([
            'q' => ['nullable', 'string', 'max:255'],
            'progress' => ['nullable', 'string', Rule::in(['not_started', 'in_progress', 'ready_certification', 'certified', 'never_login'])],
            'sort' => ['nullable', 'string', Rule::in(['name', 'progress', 'recent'])],
        ]);

        return ['q' => trim($attributes['q'] ?? ''), 'progress' => $attributes['progress'] ?? '', 'sort' => $attributes['sort'] ?? 'name'];
    }

    /**
     * @param  array{q: string, progress: string, sort: string}  $filters
     * @return Builder<User>
     */
    private function filteredStudents(User $teacher, array $filters): Builder
    {
        $students = $this->studentsFor($teacher);
        if ($filters['q'] !== '') {
            $students->where(function (Builder $query) use ($filters): void {
                $query->where('name', 'like', '%'.$filters['q'].'%')->orWhere('email', 'like', '%'.$filters['q'].'%');
            });
        }
        match ($filters['progress']) {
            'not_started' => $students->where('completed_adventure_chapters', 0),
            'in_progress' => $students->whereBetween('completed_adventure_chapters', [1, 4]),
            'ready_certification' => $students->where('completed_adventure_chapters', 5)->whereNull('certification_completed_at'),
            'certified' => $students->whereNotNull('certification_completed_at'),
            'never_login' => $students->whereNull('last_login_at'),
            default => $students,
        };
        match ($filters['sort']) {
            'progress' => $students->orderByDesc('completed_adventure_chapters')->orderBy('name'),
            'recent' => $students->orderByDesc('last_login_at'),
            default => $students->orderBy('name'),
        };

        return $students->orderBy('id');
    }
}
