<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CertificationAttempt extends Model
{
    protected $fillable = ['user_id', 'attempt_id', 'scenario', 'draft', 'result'];

    protected function casts(): array
    {
        return ['scenario' => 'array', 'draft' => 'array', 'result' => 'array'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
