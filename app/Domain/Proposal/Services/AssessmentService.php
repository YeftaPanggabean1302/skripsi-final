<?php

namespace App\Domain\Proposal\Services;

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

    public function __construct(public readonly Assessment $assessment)
    {
        parent::__construct($assessment);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attributes
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function createWithAttachment(array $attributes, array $attrAttchment): void
    {
        DB::transaction(function () use ($attributes, $attrAttchment) {
            $this->assessment->fill($attributes)->saveOrFail();
            $this->assessment->attachments()->create($attrAttchment);
        });
    }

    /**
     * Update data with attachment
     *
     * @param Assessment $assessment
     * @param array $attributes
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Assessment $assessment, array $attributes, array $attrAttchment): void
    {
        DB::transaction(function () use ($assessment, $attributes, $attrAttchment) {
            $assessment->fill($attributes)->updateOrFail();

            if (count($attrAttchment) > 0) {
                $assessment->attachments()->create($attrAttchment);
            }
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
