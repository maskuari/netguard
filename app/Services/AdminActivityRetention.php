<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Throwable;

class AdminActivityRetention
{
    public function prune(): int
    {
        return DB::table('admin_activity_logs')
            ->where('created_at', '<', now()->subMonthNoOverflow())
            ->delete();
    }

    public function pruneOncePerDay(): void
    {
        $key = 'admin-activity-retention:last-cleanup';

        if (! Cache::add($key, true, now()->addDay())) {
            return;
        }

        try {
            $this->prune();
        } catch (Throwable $exception) {
            Cache::forget($key);

            throw $exception;
        }
    }
}
