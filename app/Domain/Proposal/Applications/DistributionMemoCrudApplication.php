<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Domain\Proposal\Services\DistributionMemoService;
use App\Http\Requests\Proposal\DistributionMemoCreateRequest;
use App\Http\Requests\Proposal\DistributionMemoUpdateRequest;

class DistributionMemoCrudApplication
{
    public function __construct(
        private readonly DistributionMemoService $distributionMemoService,
    )
    {
    }

    /**
     * Create new data from attributes
     *
     * @return void
     */
    public function create(DistributionMemoCreateRequest $request): void
    {
        $this->distributionMemoService->createWithAttachment(
            [
                'memo_number' => $request->memo_number,
                'batch' => $request->batch,
                'year' => $request->year,
                'description' => $request->description,
                'status' => $request->status
            ],
            ['upload_file' => $request->attachment]
        );
    }

    /**
     * This function will always be called after the creation of a new Proposal 
     * Distribution Memo data
     *
     * @return void
     */
    public function updateTotalAndCommitment(int $id): void
    {
        $commitment = ProposalDistributionMemo::select('budget_realization')->where('distribution_memo_id', $id)->sum();
        $total = ProposalDistributionMemo::select('id')->where('distribution_memo_id', $id)->count();

        DistributionMemo::where('id', $id)->update([
            'total' => $total,
            'commitment' => $commitment
        ]);
    }

    /**
     * Get single data by ID
     *
     * @param int $id
     * @return \Illuminate\Database\Eloquent\Model
     */
    public function find(int $id): \Illuminate\Database\Eloquent\Model
    {
        return $this->distributionMemoService->findById($id);
    }

    /**
     * Update data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     */
    public function update(int $id, DistributionMemoUpdateRequest $request): void
    {
        $this->distributionMemoService->updateWithAttachment(
            $this->find($id),
        [
            'memo_number' => $request->memo_number,
            'batch' => $request->batch,
            'year' => $request->year,
            'description' => $request->description,
            'status' => $request->status
        ],
        ['upload_file' => $request->attachment]
        );
    }

    /**
     * Delete data by ID
     *
     * @param int $id
     * @return void
     */
    public function delete(int $id): void
    {
        $this->distributionMemoService->delete($id);
    }
}
