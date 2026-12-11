<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class AdminActivityRetentionTest extends TestCase
{
    use RefreshDatabase;

    public function test_command_removes_only_activity_older_than_one_calendar_month(): void
    {
        $this->travelTo(now()->setDate(2026, 3, 31)->setTime(12, 0));
        $admin = User::factory()->admin()->create();
        $this->recordActivity($admin, '2026-02-28 11:59:59');
        $this->recordActivity($admin, '2026-02-28 12:00:00');
        $this->recordActivity($admin, '2026-03-31 12:00:00');

        $this->artisan('admin:prune-activity')->assertSuccessful();

        $this->assertDatabaseCount('admin_activity_logs', 2);
        $this->assertDatabaseMissing('admin_activity_logs', ['created_at' => '2026-02-28 11:59:59']);
        $this->assertDatabaseHas('admin_activity_logs', ['created_at' => '2026-02-28 12:00:00']);
        $this->assertDatabaseHas('users', ['id' => $admin->id]);
    }

    public function test_admin_visits_clean_old_activity_at_most_once_per_day(): void
    {
        $admin = User::factory()->admin()->create();
        $old = now()->subMonths(2)->toDateTimeString();
        $this->recordActivity($admin, $old);
        $this->actingAs($admin)->get(route('admin.activity.index'))->assertOk();
        $this->assertDatabaseCount('admin_activity_logs', 0);

        $this->recordActivity($admin, $old);
        $this->get(route('admin.dashboard'))->assertOk();
        $this->assertDatabaseCount('admin_activity_logs', 1);

        $this->travel(25)->hours();
        $this->get(route('admin.activity.index'))->assertOk();
        $this->assertDatabaseCount('admin_activity_logs', 0);
    }

    private function recordActivity(User $admin, string $createdAt): void
    {
        DB::table('admin_activity_logs')->insert([
            'admin_id' => $admin->id,
            'user_id' => $admin->id,
            'action' => 'password_changed',
            'subject_name' => $admin->name,
            'subject_email' => $admin->email,
            'created_at' => $createdAt,
        ]);
    }
}
