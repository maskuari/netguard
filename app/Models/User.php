<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Fillable(['name', 'email', 'password', 'gender', 'school_group_id'])]
#[Hidden(['password', 'remember_token', 'teacher_login_password'])]
class User extends Authenticatable
{
    public const int ADVENTURE_CHAPTER_COUNT = 5;

    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'teacher_login_password' => 'encrypted',
            'completed_adventure_chapters' => 'integer',
            'is_admin' => 'boolean',
            'is_teacher' => 'boolean',
            'is_active' => 'boolean',
            'last_login_at' => 'datetime',
            'practice_score' => 'integer',
            'certification_score' => 'integer',
            'certification_completed_at' => 'datetime',
            'staff_progress_initialized_at' => 'datetime',
        ];
    }

    public function isAdmin(): bool
    {
        return (bool) $this->is_admin;
    }

    public function isTeacher(): bool
    {
        return (bool) $this->is_teacher;
    }

    public function canManageOwnProgress(): bool
    {
        return $this->isAdmin() || $this->isTeacher();
    }

    public function initializeStaffProgress(): void
    {
        if (! $this->canManageOwnProgress() || $this->staff_progress_initialized_at !== null) {
            return;
        }

        self::query()->whereKey($this->id)->whereNull('staff_progress_initialized_at')->update([
            'completed_adventure_chapters' => self::ADVENTURE_CHAPTER_COUNT,
            'practice_score' => 100,
            'certification_score' => 100,
            'certification_completed_at' => now(),
            'staff_progress_initialized_at' => now(),
        ]);
        $this->refresh();
    }

    public function schoolGroup(): BelongsTo
    {
        return $this->belongsTo(SchoolGroup::class);
    }

    public function profileAvatarPath(): string
    {
        $characterDirectory = $this->gender === 'wanita' ? 'cewe' : 'cowo';

        return 'images/asset/char/siswa/'.$characterDirectory.'/bicara_santai.webp';
    }

    public function completedAdventureChapters(): int
    {
        return max(0, min(self::ADVENTURE_CHAPTER_COUNT, (int) $this->completed_adventure_chapters));
    }

    public function adventureProgressPercentage(): int
    {
        return (int) round($this->completedAdventureChapters() / self::ADVENTURE_CHAPTER_COUNT * 100);
    }

    public function isPracticeUnlocked(): bool
    {
        return $this->completedAdventureChapters() >= 3;
    }

    public function isCertificationUnlocked(): bool
    {
        return $this->completedAdventureChapters() === self::ADVENTURE_CHAPTER_COUNT;
    }

    public function isCertificationCompleted(): bool
    {
        return $this->certification_completed_at !== null;
    }

    public function practiceAttempts(): HasMany
    {
        return $this->hasMany(PracticeAttempt::class);
    }
}
