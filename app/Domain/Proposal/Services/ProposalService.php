<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\MasterData\Models\Location;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use Carbon\Carbon;

class ProposalService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'sector',
        'location',
        'fsa',
        'survey',
        'activities',
        'beneficiary',
        'stakeholder',
        'pks',
        'fpkk',
        'bast',
        'spm',
        'proposalMemo',
    ];

    public function __construct(private readonly Proposal $proposal)
    {
        parent::__construct($proposal);
    }

    /**
     * Create proposal with custom log activity
     *
     * @param array $attributeValues
     * @param bool $isAutosave
     * @return Proposal
     * @throws \Throwable
     */
    public function createWithLog(array $attributeValues, bool $isAutosave = false): Proposal
    {
        return DB::transaction(function () use ($attributeValues, $isAutosave) {
            // update region value in table location
            if (isset($attributeValues['region'])) {
                $region = $attributeValues['region'];
                Location::where('id', $attributeValues['location_id'])->update(['region' => $region]);
                unset($attributeValues['region']);
            }

            \Log::channel('transaction')->info('proposal-create', [
                'requests' => $attributeValues
            ]);
            return tap($this->proposal->newModelInstance($attributeValues), function (Proposal $instance) use ($isAutosave) {
                activity()->disableLogging();
                $instance->save();

                if (!$isAutosave) {
                    activity()->enableLogging();
                    activityLogCustom($instance->is_draft, $instance, 'Data proposal baru telah ditambahkan dengan status draft');
                    activityLogCustom(!$instance->is_draft, $instance, 'Data proposal baru telah ditambahkan');
                } else {
                    activityLogCustom($instance->is_draft, $instance, 'Data proposal baru telah ditambahkan dengan status draft', 'autosave');
                }
            });
        });
    }

    /**
     * Update proposal with custom log activity
     *
     * @param Proposal $proposal
     * @param array $attributeValues
     * @param bool $isAutosave
     * @return Proposal
     * @throws \Throwable
     */
    public function updateWithLog(Proposal $proposal, array $attributeValues, $isAutosave = false): Proposal
    {
        return DB::transaction(function () use ($proposal, $attributeValues, $isAutosave) {
            // update region value in table location
            if (isset($attributeValues['region'])) {
                $region = $attributeValues['region'];
                Location::where('id', $attributeValues['location_id'])->update(['region' => $region]);
                unset($attributeValues['region']);
            }

            activity()->disableLogging();
            \Log::channel('transaction')->info('proposal-update', [
                'exists' => $proposal->toArray(),
                'requests' => $attributeValues
            ]);
            tap($proposal->update([
                ...collect($attributeValues)->except('phase', 'is_draft')->toArray(),
                'phase' => $proposal->phase === ProposalPhaseType::DONE ? ProposalPhaseType::DONE : $attributeValues['phase'],
                'is_draft' => !$proposal->is_draft ? false : $attributeValues['is_draft'],
            ]), function () use ($proposal, $isAutosave) {
                if (!$isAutosave) {
                    activity()->enableLogging();
                    activityLogCustom($proposal->is_draft, $proposal, 'Data proposal telah diperbaharui dengan status draft', 'updated');
                    activityLogCustom(!$proposal->is_draft, $proposal, 'Data proposal telah diperbaharui', 'updated');
                }
            });

            return $proposal;
        });
    }

    /**
     * Update column need_a_survey
     *
     * @param Proposal $proposal
     * @return void
     * @throws \Throwable
     */
    public function updateColumnNeedSurvey(Proposal $proposal): void
    {
        DB::transaction(function () use ($proposal) {
            activity()->disableLogging();
            $proposal->update([
                'need_a_survey' => !$proposal->need_a_survey
            ]);

            activity()->enableLogging();
            activityLogCustom(true, $proposal, 'Update survey lapangan menjadi ' . ($proposal->need_a_survey ? 'aktif' : 'tidak aktif'), 'updated');
        });
    }

    /**
     * Generate number proposal
     *
     * @return string
     */
    public function generateNumber(): string
    {
        $currentFullYear = Carbon::now()->year;
        $currentYear = Carbon::now()->format('y');
        $currentMonth = Carbon::now()->format('m');

        $proposal = $this->proposal->select('proposal_number')->whereYear('created_at', $currentFullYear)->orderByDesc('id')->first();
        if (!$proposal) {
            return "PROP-001/TJSL/{$currentMonth}{$currentYear}";
        }

        $proposalNumberExploded = explode('-', $proposal->proposal_number);
        $proposalNumberFormat = end($proposalNumberExploded);
        $proposalNumberFormatExploded = explode('/', $proposalNumberFormat);
        $generatedNumber = str_pad(((int)$proposalNumberFormatExploded[0] + 1), 3, '0', STR_PAD_LEFT);

        return "PROP-{$generatedNumber}/TJSL/{$currentMonth}{$currentYear}";
    }
}
