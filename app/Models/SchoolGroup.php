<?php

namespace App\Models;

use Database\Factories\SchoolGroupFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SchoolGroup extends Model
{
    /** @use HasFactory<SchoolGroupFactory> */
    use HasFactory;

    protected $fillable = ['name', 'token'];

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }
}
