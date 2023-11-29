<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Domain\Proposal\Services\DistributionMemoService;
use App\Http\Requests\Proposal\DistributionMemoCreateAutosaveRequest;
use App\Http\Requests\Proposal\DistributionMemoCreateRequest;
use App\Http\Requests\Proposal\DistributionMemoUpdateRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class DistributionMemoCrudApplication
{
    public function __construct(
        private readonly DistributionMemoService $distributionMemoService,
        private readonly TemplateFormService $templateFormService,
        private readonly ProposalDistributionMemoCrudApplication $proposalMemoCrudApplication,
    )
    {
    }

    /**
     * Create new data from attributes with condition skip approval
     *
     * @param DistributionMemoCreateRequest $request
     * @return DistributionMemo
     */
    public function create(DistributionMemoCreateRequest $request): DistributionMemo
    {
        $attributes = $request->only('memo_number', 'batch', 'year', 'description', 'status');
        $uploadFile = $request->only('upload_file');

        return $this->distributionMemoService->createWithSkipApproval($attributes, $uploadFile);
    }

    public function createOrUpdateAutosave(DistributionMemoCreateAutosaveRequest $request): DistributionMemo
    {
        $id = $request->id;

        // Jika id tidak kosong, maka update data
        if(!empty($id)) {
            DB::transaction(function() use($request, $id) {
                $proposalArray = $request->proposalArray;

                $this->distributionMemoService->updateWithAttachment(
                    $this->find($id),
                    [
                        'memo_number' => $request->memo_number,
                        'batch' => $request->batch,
                        'year' => $request->year,
                        'description' => $request->description,
                        'status' => $request->status
                    ],
                    $request->only('upload_file')
                );

                if($proposalArray !== null) {
                    $this->proposalMemoCrudApplication->update($request->proposalArray, $id);
                }
            });

            return $this->find($id);
        } 

        // Jika id kosong, maka buat data baru
        $latestMemo = DB::transaction(function () use ($request) {
            $proposalArray = $request->proposalArray;

            $latestMemo = $this->distributionMemoService->createWithSkipApproval([
                'memo_number' => $request->memo_number,
                'batch' => $request->batch,
                'year' => $request->year,
                'description' => $request->description,
                'status' => $request->status
            ], $request->only('upload_file'));

            if($proposalArray !== null) {
                $this->proposalMemoCrudApplication->create($request->proposalArray, $latestMemo->id);
            }
            $this->updateTotalAndCommitment($latestMemo->id);

            return $latestMemo;
        });

        return $latestMemo;
    }

    /**
     * This function will always be called after the creation of a new Proposal
     * Distribution Memo data
     *
     * @return void
     */
    public function updateTotalAndCommitment(int $id): void
    {
        $commitment = ProposalDistributionMemo::where('distribution_memo_id', $id)->sum('budget_realization');
        $total = ProposalDistributionMemo::select('id')
            ->where('distribution_memo_id', $id)
            ->count();

        $distributionMemo = $this->find($id);
        $distributionMemo->update([
            'total' => $total,
            'commitment' => $commitment
        ]);
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama Memo
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::DISTRIBUTION_MEMO);
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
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
     * Get single approve data by ID
     *
     * @param int $id
     * @return \Illuminate\Database\Eloquent\Model | null
     */
    public function findApproval(int $id): \Illuminate\Database\Eloquent\Model | null
    {
        $memo = $this->distributionMemoService->findById($id);

        return $memo->approvals()->first();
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
            ['upload_file' => $request->upload_file]
        );
    }

    public function createOrUpdate(DistributionMemoAutosaveRequest $request): DistributionMemo
    {
        $id = $request->id;
        if(!empty($id)) {
            $this->distributionMemoService->updateWithAttachment(
                $this->find($id),
                [
                    'memo_number' => $request->memo_number,
                    'batch' => $request->batch,
                    'year' => $request->year,
                    'description' => $request->description,
                    'status' => $request->status
                ],
                ['upload_file' => $request->upload_file]
            );

            return $this->find($id);
        } else {
            $latestMemo = DB::transaction(function () use ($request) {
                $attributes = $request->only('memo_number', 'batch', 'year', 'description', 'status');
                $uploadFile = $request->only('upload_file');

                $latestMemo = $this->distributionMemoService->createWithSkipApproval($attributes, $uploadFile);

                $this->proposalMemoCrudApplication->create($request->proposalArray, $latestMemo->id);
                $this->distributionMemoCrudApplication->updateTotalAndCommitment($latestMemo->id);
    
                return $latestMemo;
            });

            return $latestMemo;
        }
    }

    /**
     * Delete data from attributes
     *
     * @param int $id
     * @param array $attributeValues
     * @return void
     */
    public function delete(int $id): void
    {
        $selectedProposalIds = ProposalDistributionMemo::where('distribution_memo_id', $id)->pluck('proposal_id')->toArray();
        foreach ($selectedProposalIds as $item) {
            Proposal::where('id', $item)->update([
                'is_assigned_to_memo' => false
            ]);
        }
        $this->distributionMemoService->delete($id);
    }
}
