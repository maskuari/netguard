<?php

use App\Services\AdminActivityRetention;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('admin:prune-activity', function (AdminActivityRetention $retention): void {
    $deleted = $retention->prune();
    $this->info($deleted.' aktivitas berumur lebih dari satu bulan dihapus.');
})->purpose('Hapus riwayat aktivitas admin yang lebih dari satu bulan');

Schedule::command('admin:prune-activity')->daily()->withoutOverlapping();
