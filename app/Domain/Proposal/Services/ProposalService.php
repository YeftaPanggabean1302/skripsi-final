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
}
