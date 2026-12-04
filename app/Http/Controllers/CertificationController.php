<?php

namespace App\Http\Controllers;

use App\Models\CertificationAttempt;
use App\Services\CertificationEvaluator;
use App\Services\CertificationScenario;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\View\View;

class CertificationController extends Controller
{
    public function show(Request $request, CertificationScenario $scenarios): View|RedirectResponse
    {
        if (! $request->user()->isCertificationUnlocked()) {
            return redirect()->route('homepage')->with('status', 'Selesaikan seluruh Adventure untuk membuka Certification Mode.');
        }
        $id = (string) $request->query('attempt', '');
        $attempt = $id !== '' ? $this->findAttempt($request, $id) : null;
        if (! $attempt && $id === '') {
            $attempt = CertificationAttempt::query()->where('user_id', $request->user()->id)->whereNull('result')->latest('id')->first();
        }
        if (! $attempt && $id !== '') {
            $legacy = $request->session()->get('certification.attempts.'.$id);
            if (is_array($legacy) && ($legacy['owner'] ?? null) === $request->user()->id) {
                $attempt = CertificationAttempt::query()->create(['user_id' => $request->user()->id, 'attempt_id' => $id, 'scenario' => $legacy, 'draft' => $legacy['draft'] ?? null, 'result' => $legacy['result'] ?? null]);
            }
        }
        if (! $attempt) {
            $scenario = $scenarios->generate();
            $scenario['owner'] = $request->user()->id;
            $attempt = CertificationAttempt::query()->create(['user_id' => $request->user()->id, 'attempt_id' => $scenario['id'], 'scenario' => $scenario]);
        }
        if ($id !== $attempt->attempt_id) {
            return redirect()->route('certification', ['attempt' => $attempt->attempt_id]);
        }
        $scenario = $attempt->scenario;
        $scenario['draft'] = $attempt->draft;
        $scenario['result'] = $attempt->result;
        unset($scenario['owner'], $scenario['rules']);

        return view('practice', ['scenario' => $scenario]);
    }

    public function save(Request $request, string $attempt): JsonResponse
    {
        abort_unless($request->user()->isCertificationUnlocked(), 403);
        $record = $this->findAttempt($request, $attempt);
        abort_unless($record, 404);
        abort_if($record->result !== null, 409, 'Ujian ini sudah selesai.');
        abort_if(strlen($request->getContent()) > 524288, 413);

        $data = $request->validate([
            'draft' => ['required', 'array'],
            'draft.devices' => ['required', 'array'],
            'draft.devices.hap' => ['required', 'array'],
            'draft.devices.hex' => ['required', 'array'],
            'draft.physical' => ['required', 'array'],
            'draft.activeDevice' => ['required', 'in:hap,hex'],
            'draft.savedAt' => ['required', 'integer', 'min:1'],
        ]);
        $saveResult = DB::transaction(function () use ($record, $data): array {
            $locked = CertificationAttempt::query()->lockForUpdate()->findOrFail($record->id);
            if ($data['draft']['savedAt'] > (int) data_get($locked->draft, 'savedAt', 0)) {
                $locked->update(['draft' => $data['draft']]);

                return ['saved' => true, 'accepted' => true, 'savedAt' => $data['draft']['savedAt']];
            }

            return ['saved' => true, 'accepted' => false, 'savedAt' => (int) data_get($locked->draft, 'savedAt', 0)];
        });

        return response()->json($saveResult);
    }

    public function certificate(Request $request): View|RedirectResponse
    {
        $user = $request->user();
        if (! $user->isCertificationCompleted()) {
            return redirect()->route('homepage')->with('status', 'Selesaikan Certification Mode terlebih dahulu untuk mendapatkan sertifikat.');
        }

        return view('certification-certificate', ['student' => $user]);
    }

    public function check(Request $request, string $attempt, CertificationEvaluator $evaluator): JsonResponse
    {
        abort_unless($request->user()->isCertificationUnlocked(), 403);
        $record = $this->findAttempt($request, $attempt);
        abort_unless($record, 404);
        if ($record->result !== null) {
            return response()->json($record->result);
        }
        abort_if(strlen($request->getContent()) > 524288, 413);
        $data = $request->validate(['state' => ['required', 'array'], 'state.devices' => ['required', 'array'], 'state.devices.hap' => ['required', 'array'], 'state.devices.hex' => ['required', 'array'], 'state.physical' => ['required', 'array'], 'finalize' => ['sometimes', 'boolean'], 'savedAt' => ['sometimes', 'integer', 'min:1'], 'activeDevice' => ['sometimes', 'in:hap,hex']]);
        $result = $evaluator->evaluate($record->scenario, $data['state']);
        if (isset($data['savedAt'])) {
            DB::transaction(function () use ($record, $data): void {
                $locked = CertificationAttempt::query()->lockForUpdate()->findOrFail($record->id);
                if ($data['savedAt'] > (int) data_get($locked->draft, 'savedAt', 0)) {
                    $locked->update(['draft' => ['devices' => $data['state']['devices'], 'physical' => $data['state']['physical'], 'activeDevice' => $data['activeDevice'] ?? 'hap', 'savedAt' => $data['savedAt']]]);
                }
            });
        }
        if (! ($data['finalize'] ?? false) || ! $result['correct']) {
            return response()->json($result);
        }
        $record->update(['result' => $result]);
        if ($result['correct']) {
            $user = $request->user();
            $user->forceFill([
                'certification_score' => 100,
                'certification_completed_at' => $user->certification_completed_at ?? now(),
            ])->save();
        }

        return response()->json($result);
    }

    private function findAttempt(Request $request, string $attempt): ?CertificationAttempt
    {
        return CertificationAttempt::query()->where('user_id', $request->user()->id)->where('attempt_id', $attempt)->first();
    }
}
