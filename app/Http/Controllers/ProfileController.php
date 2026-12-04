<?php

namespace App\Http\Controllers;

use App\Models\CertificationAttempt;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class ProfileController extends Controller
{
    public function show(Request $request): View
    {
        $user = $request->user();
        $attempts = Schema::hasTable('practice_attempts') ? $user->practiceAttempts() : collect();

        return view('profile', [
            'student' => $user,
            'completedChapters' => $user->completedAdventureChapters(),
            'practiceAverage' => $attempts instanceof HasMany ? $attempts->avg('score') : null,
            'practiceAttemptCount' => $attempts instanceof HasMany ? $attempts->count() : 0,
            'recentPracticeAttempts' => $attempts instanceof HasMany ? $attempts->latest()->limit(5)->get() : collect(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $user = $request->user();
        $attributes = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'gender' => ['required', 'string', Rule::in(['pria', 'wanita'])],
        ]);

        $user->fill($attributes)->save();

        return back()->with('status', 'Identitas profil berhasil diperbarui.');
    }

    public function resetProgress(Request $request): JsonResponse|RedirectResponse
    {
        $user = $request->user();

        DB::transaction(function () use ($user): void {
            $user->forceFill([
                'completed_adventure_chapters' => 0,
                'practice_score' => null,
                'certification_score' => null,
                'certification_completed_at' => null,
            ])->save();
            if (Schema::hasTable('practice_attempts')) {
                $user->practiceAttempts()->delete();
            }
            if (Schema::hasTable('certification_attempts')) {
                CertificationAttempt::query()->where('user_id', $user->id)->delete();
            }
        });

        $request->session()->forget(['practice.attempts', 'practice.previous_type', 'certification.attempts']);

        if ($request->expectsJson()) {
            return response()->json([
                'message' => 'Semua progres belajar berhasil direset.',
                'redirect' => route('adventure'),
            ]);
        }

        return redirect()->route('adventure')->with('status', 'Semua progres belajar berhasil direset.');
    }
}
