<?php

namespace Tests\Feature;

use App\Models\CertificationAttempt;
use App\Models\User;
use App\Services\CertificationEvaluator;
use App\Services\CertificationScenario;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CertificationModeTest extends TestCase
{
    use RefreshDatabase;

    public function test_certification_requires_login_and_all_adventure_chapters(): void
    {
        $this->get(route('certification'))->assertRedirect(route('login'));
        $this->actingAs(User::factory()->create(['completed_adventure_chapters' => 4]))->get(route('certification'))->assertRedirect(route('homepage'));
        $this->postJson(route('certification.check', 'missing'), ['state' => []])->assertForbidden();
    }

    public function test_full_case_renders_with_empty_devices_and_no_right_hand_instructions(): void
    {
        $user = User::factory()->create(['completed_adventure_chapters' => 5]);
        $url = $this->actingAs($user)->get(route('certification'))->assertRedirect()->headers->get('Location');
        $response = $this->get($url)->assertOk()->assertSee('Detail Instruksi')->assertSee('Selesaikan konfigurasi')->assertSee('Kantor Nusantara')->assertSee('certification.css')->assertDontSee('aria-label="Petunjuk studi kasus"', false);
        $scenario = $response->viewData('scenario');
        $this->assertArrayNotHasKey('rules', $scenario);
        $this->assertArrayNotHasKey('owner', $scenario);
        foreach (['hap', 'hex'] as $key) {
            $this->assertEmpty($scenario['devices'][$key]['tables']['addresses']);
            $this->assertEmpty($scenario['devices'][$key]['tables']['dhcp']);
            $this->assertEmpty($scenario['devices'][$key]['tables']['hotspot']);
            $this->assertFalse($scenario['devices'][$key]['session']['connected']);
        }
        $this->assertEmpty($scenario['initialState']['physical']['wires']['a']);
        $this->assertSame(5, $user->fresh()->completedAdventureChapters());
        $this->actingAs($user)->get(route('homepage'))->assertSee(route('certification'));
    }

    public function test_complete_configuration_passes_case_insensitively_but_wrong_ip_and_vlan_fail(): void
    {
        $scenario = app(CertificationScenario::class)->generate();
        $state = $this->solution($scenario);
        $evaluator = app(CertificationEvaluator::class);
        $this->assertTrue($evaluator->evaluate($scenario, $state)['correct']);
        $state = $this->uppercase($state);
        $this->assertTrue($evaluator->evaluate($scenario, $state)['correct']);
        $state['devices']['hap']['tables']['addresses'][0]['address'] = '172.26.41.1/24';
        $state['devices']['hex']['tables']['switchVlans'][0]['vlanId'] = 111;
        $result = $evaluator->evaluate($scenario, $state);
        $this->assertFalse($result['correct']);
        $this->assertGreaterThanOrEqual(2, $result['errorCount']);
        $this->assertSame(count($result['errors']), $result['errorCount']);
    }

    public function test_wrong_wires_and_unused_dhcp_pool_are_reported_per_pin_and_service(): void
    {
        $scenario = app(CertificationScenario::class)->generate();
        $state = $this->solution($scenario);
        $state['physical']['wires']['a'][0] = 'biru';
        $state['physical']['wires']['b'][3] = 'oranye';
        $state['devices']['hap']['tables']['dhcp'][0]['pool'] = 'missing';
        $result = app(CertificationEvaluator::class)->evaluate($scenario, $state);
        $this->assertSame(3, $result['errorCount']);
        $this->assertStringContainsString('ujung A pin 1', implode(' ', $result['errors']));
        $this->assertStringContainsString('ujung B pin 4', implode(' ', $result['errors']));
        $this->assertStringContainsString('belum memakai pool', implode(' ', $result['errors']));
    }

    public function test_attempt_is_owned_by_account_and_first_result_cannot_be_replaced(): void
    {
        $owner = User::factory()->create(['completed_adventure_chapters' => 5]);
        $location = $this->actingAs($owner)->get(route('certification'))->assertRedirect()->headers->get('Location');
        $attempt = CertificationAttempt::query()->where('user_id', $owner->id)->firstOrFail()->scenario;
        $url = route('certification.check', $attempt['id']);
        $state = $this->solution($attempt);
        $this->actingAs(User::factory()->create(['completed_adventure_chapters' => 5]))->postJson($url, ['state' => $state])->assertNotFound();
        $this->actingAs($owner)->postJson($url, ['state' => $state, 'finalize' => true])->assertOk()->assertJson(['correct' => true, 'errorCount' => 0]);
        $state['devices']['hap']['identity'] = 'wrong';
        $this->postJson($url, ['state' => $state])->assertOk()->assertJson(['correct' => true]);
        $this->assertSame(5, $owner->fresh()->completedAdventureChapters());
    }

    public function test_preview_reports_errors_without_locking_attempt_and_final_confirmation_requires_correct_configuration(): void
    {
        $user = User::factory()->create(['completed_adventure_chapters' => 5]);
        $location = $this->actingAs($user)->get(route('certification'))->assertRedirect()->headers->get('Location');
        $attempt = CertificationAttempt::query()->where('user_id', $user->id)->firstOrFail()->scenario;
        $url = route('certification.check', $attempt['id']);
        $state = $this->solution($attempt);
        $correctIdentity = $state['devices']['hap']['identity'];
        $state['devices']['hap']['identity'] = 'wrong';

        $this->postJson($url, ['state' => $state])->assertOk()->assertJson(['correct' => false]);
        $this->postJson($url, ['state' => $state, 'finalize' => true])->assertOk()->assertJson(['correct' => false]);
        $this->assertNull(CertificationAttempt::query()->where('attempt_id', $attempt['id'])->firstOrFail()->result);
        $this->assertNull($user->fresh()->certification_completed_at);

        $state['devices']['hap']['identity'] = $correctIdentity;
        $this->postJson($url, ['state' => $state])->assertOk()->assertJson(['correct' => true]);
        $this->assertNull(CertificationAttempt::query()->where('attempt_id', $attempt['id'])->firstOrFail()->result);
        $this->postJson($url, ['state' => $state, 'finalize' => true])->assertOk()->assertJson(['correct' => true]);
        $this->assertNotNull($user->fresh()->certification_completed_at);
    }

    public function test_cable_connections_survive_refresh_through_saved_certification_draft(): void
    {
        $user = User::factory()->create(['completed_adventure_chapters' => 5]);
        $url = $this->actingAs($user)->get(route('certification'))->assertRedirect()->headers->get('Location');
        $scenario = $this->get($url)->assertOk()->viewData('scenario');
        $draft = [
            'devices' => $scenario['devices'],
            'physical' => $scenario['initialState']['physical'],
            'activeDevice' => 'hap',
            'savedAt' => 123456,
        ];
        $draft['physical']['connections'] = ['internet' => 'ether1', 'switch' => 'ether2'];
        $draft['physical']['pcDevice'] = 'hap';
        $draft['physical']['pcPort'] = 'ether3';
        $draft['physical']['hexUplink'] = 'ether1';
        $draft['physical']['pcLan'] = true;

        $this->postJson(route('certification.save', $scenario['id']), ['draft' => $draft])->assertOk()->assertJson(['saved' => true, 'accepted' => true, 'savedAt' => 123456]);
        $reloaded = $this->get($url)->assertOk()->viewData('scenario');
        $this->assertSame($draft['physical']['connections'], $reloaded['draft']['physical']['connections']);
        $this->assertSame($draft['physical'], $reloaded['draft']['physical']);

        $this->flushSession();
        $resumedUrl = $this->actingAs($user)->get(route('certification'))->assertRedirect()->headers->get('Location');
        $this->assertSame($url, $resumedUrl);
        $resumed = $this->get($resumedUrl)->assertOk()->viewData('scenario');
        $this->assertSame($draft['physical']['connections'], $resumed['draft']['physical']['connections']);
        $this->assertSame($draft['physical'], $resumed['draft']['physical']);

        $olderDraft = $draft;
        $olderDraft['savedAt'] = 123455;
        $olderDraft['physical']['connections'] = [];
        $this->postJson(route('certification.save', $scenario['id']), ['draft' => $olderDraft])->assertOk()->assertJson(['saved' => true, 'accepted' => false, 'savedAt' => 123456]);
        $this->assertSame($draft['physical']['connections'], CertificationAttempt::query()->where('attempt_id', $scenario['id'])->firstOrFail()->draft['physical']['connections']);

        $this->postJson(route('certification.check', $scenario['id']), ['state' => ['devices' => $scenario['devices'], 'physical' => $olderDraft['physical']], 'savedAt' => 123455])->assertOk();
        $this->assertSame($draft['physical']['connections'], CertificationAttempt::query()->where('attempt_id', $scenario['id'])->firstOrFail()->draft['physical']['connections']);
    }

    public function test_missing_saved_hap_cables_do_not_fail_an_otherwise_correct_configuration(): void
    {
        $scenario = app(CertificationScenario::class)->generate();
        $state = $this->solution($scenario);
        $state['physical']['connections'] = [];

        $result = app(CertificationEvaluator::class)->evaluate($scenario, $state);

        $this->assertTrue($result['correct']);
        $this->assertSame([], $result['errors']);

        $state['physical']['connections'] = ['internet' => 'ether3', 'switch' => 'ether4'];
        $result = app(CertificationEvaluator::class)->evaluate($scenario, $state);

        $this->assertFalse($result['correct']);
        $this->assertContains('Topologi hAP - kabel internet harus pada ether1.', $result['errors']);
        $this->assertContains('Topologi hAP - kabel switch harus pada ether2.', $result['errors']);
    }

    public function test_repeated_configuration_previews_are_not_blocked_after_ten_checks(): void
    {
        $user = User::factory()->create(['completed_adventure_chapters' => 5]);
        $this->actingAs($user)->get(route('certification'));
        $attempt = CertificationAttempt::query()->where('user_id', $user->id)->firstOrFail()->scenario;
        $state = ['devices' => $attempt['devices'], 'physical' => $attempt['initialState']['physical']];

        for ($check = 0; $check < 12; $check++) {
            $this->postJson(route('certification.check', $attempt['id']), ['state' => $state])->assertOk()->assertJson(['correct' => false]);
        }
    }

    /** @param array<string, mixed> $scenario
     * @return array<string, mixed>
     */
    private function solution(array $scenario): array
    {
        $state = ['devices' => $scenario['devices'], 'physical' => $scenario['initialState']['physical']];
        foreach (['hap', 'hex'] as $key) {
            foreach ($scenario['rules'][$key] as $rule) {
                if (isset($rule['absent'])) {
                    continue;
                }
                if (isset($rule['table'])) {
                    $rows = &$state['devices'][$key]['tables'][$rule['table']];
                    $index = null;
                    foreach ($rows as $candidate => $row) {
                        if (array_intersect_assoc($row, $rule['where']) === $rule['where']) {
                            $index = $candidate;
                            break;
                        }
                    }
                    $index ??= count($rows);
                    $rows[$index] = [...($rows[$index] ?? []), ...$rule['where'], ...$rule['fields']];
                    unset($rows);
                } elseif (isset($rule['heading'])) {
                    data_set($state['devices'][$key], $rule['path'], '<h1>'.$rule['heading'].'</h1><form><input name="username"><input name="password"></form>');
                } else {
                    data_set($state['devices'][$key], $rule['path'], $rule['expected']);
                }
            }
            $state['devices'][$key]['session']['connectedMac'] = $scenario['devices'][$key]['session']['mac'];
        }
        foreach (['172.26.40', '172.26.50', '172.26.30'] as $index => $net) {
            $state['devices']['hap']['tables']['dhcp'][$index]['pool'] = 'pool-'.$index;
            $state['devices']['hap']['tables']['pools'][] = ['name' => 'pool-'.$index, 'ranges' => $net.'.50-'.$net.'.99', 'disabled' => false];
        }
        $state['physical'] = ['wires' => array_fill_keys(['a', 'b'], ['putih-oranye', 'oranye', 'putih-hijau', 'biru', 'putih-biru', 'hijau', 'putih-cokelat', 'cokelat']), 'crimp' => ['a' => true, 'b' => true], 'tested' => true, 'connections' => ['internet' => 'ether1', 'switch' => 'ether2'], 'hexUplink' => 'ether1', 'pcLan' => true, 'powered' => true];

        return $state;
    }

    private function uppercase(mixed $value): mixed
    {
        if (is_array($value)) {
            return array_map(fn (mixed $item): mixed => $this->uppercase($item), $value);
        }

        return is_string($value) ? strtoupper($value) : $value;
    }
}
