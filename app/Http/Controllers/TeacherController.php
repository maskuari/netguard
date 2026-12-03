<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class TeacherController extends Controller
{
    public function index(Request $request): View
    {
        /** @var User $teacher */
        $teacher = $request->user();
        abort_unless($teacher->isTeacher() && $teacher->is_active && $teacher->school_group_id, 403);

        $students = User::query()
            ->where('school_group_id', $teacher->school_group_id)
            ->where('is_admin', false)
            ->where('is_teacher', false);

        return view('teacher-dashboard', [
            'teacher' => $teacher->load('schoolGroup'),
            'students' => (clone $students)->orderBy('name')->paginate(20),
            'totalStudents' => (clone $students)->count(),
            'completedStudents' => (clone $students)->where('completed_adventure_chapters', User::ADVENTURE_CHAPTER_COUNT)->count(),
            'certifiedStudents' => (clone $students)->whereNotNull('certification_completed_at')->count(),
        ]);
    }
}
