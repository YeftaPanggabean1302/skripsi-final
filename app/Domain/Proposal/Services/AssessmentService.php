<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\IAM\Services\RoleService;
use App\Domain\Proposal\Enums\AssessmentRolePhase;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\Assessment;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class AssessmentService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
        'proposal',
        'approvals',
        'activities',
    ];

    public function __construct(
        private readonly Assessment $assessment,
        private readonly RoleService $roleService,
    )
    {
        parent::__construct($assessment);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attributes
     * @param array $attrProposals
     * @param array $attrAttchment
     * @return Assessment
     * @throws \Throwable
     */
    public function createWithAttachment(array $attributes, array $attrProposals, array $attrAttchment): Assessment
    {
        return DB::transaction(function () use ($attributes, $attrProposals, $attrAttchment) {
            return tap($this->assessment->newModelInstance($attributes), function ($instance) use ($attributes, $attrProposals, $attrAttchment) {
                $instance->save();
                $instance->proposal->update($attrProposals);
                $instance->attachments()->create($attrAttchment);
                if ($attributes['status'] !== ProposalStatus::DRAFT) {
                    $this->createPhases($instance);
                }
            });
        });
    }

    /**
     * Fungsi ini untuk menyimpan data phase berdasarkan roles dengan status default PENDING
     *
     * @param Assessment $assessment
     * @return void
     */
    public function createPhases(Assessment $assessment): void
    {
        $assessment->phases()->createMany(
            collect(AssessmentRolePhase::getValues())->map(function ($role) {
                return [
                    'role_id' => $this->roleService->findByName($role)->id,
                    'status' => PhaseStatus::PENDING,
                ];
            })->toArray()
        );
    }

    /**
     * Update data with attachment
     *
     * @param Assessment $assessment
     * @param array $attributes
     * @param array $attrProposals
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Assessment $assessment, array $attributes, array $attrProposals, array $attrAttchment): void
    {
        DB::transaction(function () use ($assessment, $attributes, $attrProposals, $attrAttchment) {
            return tap($assessment->update($attributes), function () use ($assessment, $attrProposals, $attrAttchment) {
                $assessment->proposal->update($attrProposals);
                if (!empty($attrAttchment['upload_file'])) {
                    $assessment->attachments()->create($attrAttchment);
                }
            });
        });
    }

    /**
     * Fungsi ini untuk mencari data berdasarkan proposal_id
     *
     * @param int $proposal_id
     * @return Model|Builder|Assessment
     */
    public function findByProposalId(int $proposal_id): Model|Builder|Assessment
    {
        return $this->assessment->where('proposal_id', $proposal_id)->firstOrFail();
    }
}
