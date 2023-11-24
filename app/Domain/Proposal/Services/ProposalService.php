<?php

namespace App\Domain\Proposal\Services;

use Illuminate\Support\Str;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\MasterData\Models\Location;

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
     * @return Proposal
     * @throws \Throwable
     */
    public function createWithLog(array $attributeValues): Proposal
    {
        return DB::transaction(function () use ($attributeValues) {
            // update region value in table location
            if (isset($attributeValues['region'])) {
                $region = $attributeValues['region'];
                Location::where('id', $attributeValues['location_id'])->update(['region' => $region]);
                unset($attributeValues['region']);
            }

            return tap($this->proposal->newModelInstance($attributeValues), function (Proposal $instance) {
                activity()->disableLogging();
                $instance->save();

                activity()->enableLogging();
                activityLogCustom($instance->is_draft, $instance, 'Data proposal baru telah ditambahkan dengan status draft');
                activityLogCustom(!$instance->is_draft, $instance, 'Data proposal baru telah ditambahkan');
            });
        });
    }

    /**
     * Update proposal with custom log activity
     *
     * @param Proposal $proposal
     * @param array $attributeValues
     * @return Proposal
     * @throws \Throwable
     */
    public function updateWithLog(Proposal $proposal, array $attributeValues): Proposal
    {
        return DB::transaction(function () use ($proposal, $attributeValues) {
            // update region value in table location
            if (isset($attributeValues['region'])) {
                $region = $attributeValues['region'];
                Location::where('id', $attributeValues['location_id'])->update(['region' => $region]);
                unset($attributeValues['region']);
            }

            activity()->disableLogging();
            tap($proposal->update($attributeValues), function () use ($proposal) {
                activity()->enableLogging();
                activityLogCustom($proposal->is_draft, $proposal, 'Data proposal telah diperbaharui dengan status draft', 'updated');
                activityLogCustom(!$proposal->is_draft, $proposal, 'Data proposal telah diperbaharui', 'updated');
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
        $year = date('y');
        $month = date('m');

        $proposal = $this->proposal->select('proposal_number')->orderByDesc('id')->first();
        if (!$proposal) {
            return "PROP-001/TJSL/{$month}{$year}";
        }

        $number_exists = Str::between($proposal->proposal_number, 'PROP-', "/TJSL/{$month}{$year}");
        if (is_numeric($number_exists)) {
            $number = str_pad(((int)$number_exists + 1), 3, '0', STR_PAD_LEFT);
        } else {
            $number = '001';
        }

        return "PROP-{$number}/TJSL/{$month}{$year}";
    }
}
