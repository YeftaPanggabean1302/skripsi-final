<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Models\Proposal;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;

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
        'spm'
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
     * @return void
     * @throws \Throwable
     */
    public function updateWithLog(Proposal $proposal, array $attributeValues): void
    {
        DB::transaction(function () use ($proposal, $attributeValues) {
            activity()->disableLogging();
            return tap($proposal->update($attributeValues), function () use ($proposal) {
                activity()->enableLogging();
                activityLogCustom($proposal->is_draft, $proposal, 'Data proposal telah diperbaharui dengan status draft', 'updated');
                activityLogCustom(!$proposal->is_draft, $proposal, 'Data proposal telah diperbaharui', 'updated');
            });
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

            if (!$proposal->need_a_survey) {
                $proposal->survey()->delete();
            }

            activity()->enableLogging();
            activityLogCustom(true, $proposal, 'Update survey lapangan menjadi ' . ($proposal->need_a_survey ? 'aktif' : 'tidak aktif'), 'updated');
        });
    }
}
