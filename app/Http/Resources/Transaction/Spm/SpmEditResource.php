<?php

namespace App\Http\Resources\Transaction\Spm;

use Illuminate\Http\Request;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Proposal\Enums\ProposalType;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Resources\Json\JsonResource;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;

class SpmEditResource extends JsonResource
{
    /**
     * The "data" wrapper that should be applied.
     *
     * @var string|null
     */
    public static $wrap = null;

    /**
     * Transform the resource into an array.
     *
     * @param Request $request
     * @return array|Arrayable|\JsonSerializable
     * @throws \Throwable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        $spmData = Spm::find($this->current_spm_id);
        $attachmentData = $this->getCorrectAttachmentData($spmData->created_at);

        return [
            'spm_data' => [
                'spm_id' => $spmData->id,
                'spm_number' => $spmData->spm_number,
                'spm_type' => $spmData->spm_type,
                'payment_amount' => $attachmentData['fpkk_allocated_budget'],
                'payment_type' => $spmData->payment_type,
                'beneficiary_name' => $spmData->beneficiary_name,
            ],
            'proposal_id' => $this->id ?? null,
            'beneficiary' => [
                'beneficiary_id' => $this->beneficiary?->id ?? null,
                'bank_ref_name' => $this->beneficiary?->bank_ref_name ?? null,
                'bank_name' => $this->beneficiary?->bank_name ?? null,
                'bank_account_number' => $this->beneficiary?->bank_account_number ?? null,
                'bank_branch_office' => $this->beneficiary?->bank_branch_office ?? null
            ],
            'assessment_attachment' => $this->assessment ? $this->whenLoaded('assessment', attachmentResource($this->assessment->attachments()->first()->upload_file)) : null,
            'pks_attachment' => $this->whenLoaded('pks', $attachmentData['pks_attachment']),
            'bast_attachment' => $this->whenLoaded('bast', $attachmentData['bast_attachment']),
            'fpkk_attachment' => $this->whenLoaded('fpkk', $attachmentData['fpkk_attachment']),
            'distribution_memo_attachment' => !empty($attachmentData['distribution_memo_attachment']) ? $this->whenLoaded('proposalMemo', $attachmentData['distribution_memo_attachment']) : null,
            'spm_attachment' => $spmData->attachments()->first() ? attachmentResource($spmData->attachments()->first()->upload_file) : null,
            'listBeneficiaryDocuments' => $this->whenLoaded('beneficiary', $this->getBeneficiaryDocumentResource()),
            'status' => $spmData->status
        ];
    }

    /**
     * Get the beneficiary document resource.
     * @return array
     * @throws \Throwable
     */
    private function getBeneficiaryDocumentResource(): array
    {
        return $this->beneficiary ? collect($this->beneficiary->beneficiaryDocument()->get())->map(function ($item) {
            $spm = Spm::find($this->current_spm_id);
            $selectedBeneficiaryDocumentIds = $spm->beneficiaryDocuments()->pluck('id')->toArray();

            if (in_array($item->id, $selectedBeneficiaryDocumentIds)) {
                return [
                    'document_id' => $item->id,
                    'beneficiary_id' => $item->beneficiary?->id,
                    'document_name' => $item->supportDocument?->name,
                    'support_document_id' => $item->supportDocument?->id,
                    'document_attachment' => attachmentResource($item->attachments()->first()->upload_file),
                    'is_selected' => in_array($item->id, $selectedBeneficiaryDocumentIds),
                ];
            }

            return [];
        })->filter()->values()->toArray() : [];
    }

    /**
     * Fungsi ini untuk mengambil data attachment sesuai dengan tahap relasi proposal
     *
     * @param string $spmCreatedAt
     * @return array
     */
    public function getCorrectAttachmentData(string $spmCreatedAt): array
    {
        $fpkkData = $this->fpkk()->get();
        $bastData = $this->bast()->get();
        $pksData = $this->pks()->get();
        $distributionMemo = $this->proposalMemo()->first()?->distributionMemo()->get();

        $duplicateSpmProposals = Spm::where([
            ['proposal_id', $this->proposal_id],
            ['created_at', '<', $spmCreatedAt]
        ])
            ->latest()
            ->pluck('payment_amount', 'proposal_id')
            ->toArray();

        $duplicateSpmProposalsCount = (count($duplicateSpmProposals) - 1) < 0 ? 0 : count($duplicateSpmProposals) - 1;

        if ($this->type == ProposalType::SMI_SHARE) {
            $data = [
                'fpkk_attachment' => isset($fpkkData[$duplicateSpmProposalsCount]) ? attachmentResource(
                    $fpkkData[$duplicateSpmProposalsCount]
                        ->attachments()
                        ->first()
                        ->upload_file
                ) : null,
                'bast_attachment' => null,
                'pks_attachment' => null,
                'fpkk_allocated_budget' => isset($fpkkData[$duplicateSpmProposalsCount]) ? $fpkkData[$duplicateSpmProposalsCount]->allocated_budget : null,
            ];

            return $data;
        }

        $proposalHasPksCounter = 0;
        if ($duplicateSpmProposalsCount > 0) {
            foreach ($duplicateSpmProposals as $item => $value) {
                if ((int)$value >= FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
                    $proposalHasPksCounter++;
                }
            }
        }

        $proposalHasPksCounter = ($proposalHasPksCounter - 1) < 0 ? 0 : $proposalHasPksCounter - 1;
        $correctPksData = $pksData[$proposalHasPksCounter] ?? null;
        if ($correctPksData) {
            $data = [
                'fpkk_attachment' => isset($fpkkData[$duplicateSpmProposalsCount]) ? attachmentResource(
                    $fpkkData[$duplicateSpmProposalsCount]
                        ->attachments()
                        ->first()
                        ->upload_file
                ) : null,
                'bast_attachment' => isset($bastData[$duplicateSpmProposalsCount]) ? attachmentResource(
                    $bastData[$duplicateSpmProposalsCount]
                        ->attachments()
                        ->first()
                        ->upload_file
                ) : null,
                'pks_attachment' => attachmentResource(
                    $correctPksData
                        ->attachmentSheets()
                        ->first()
                        ->upload_file
                ),
                'fpkk_allocated_budget' => isset($fpkkData[$duplicateSpmProposalsCount]) ? $fpkkData[$duplicateSpmProposalsCount]->allocated_budget : null,
                'distribution_memo_attachment' => isset($distributionMemo[$duplicateSpmProposalsCount]) ? attachmentResource(
                    $distributionMemo[$duplicateSpmProposalsCount]->attachments->first()->upload_file
                ) : null,
            ];
        } else {
            $data = [
                'fpkk_attachment' => isset($fpkkData[$duplicateSpmProposalsCount]) ? attachmentResource(
                    $fpkkData[$duplicateSpmProposalsCount]
                        ->attachments()
                        ->first()
                        ->upload_file
                ) : null,
                'bast_attachment' => isset($bastData[$duplicateSpmProposalsCount]) ? attachmentResource(
                    $bastData[$duplicateSpmProposalsCount]
                        ->attachments()
                        ->first()
                        ->upload_file
                ) : null,
                'pks_attachment' => null,
                'fpkk_allocated_budget' => isset($fpkkData[$duplicateSpmProposalsCount]) ? $fpkkData[$duplicateSpmProposalsCount]->allocated_budget : null,
                'distribution_memo_attachment' => isset($distributionMemo[$duplicateSpmProposalsCount]) ? attachmentResource(
                    $distributionMemo[$duplicateSpmProposalsCount]->attachments->first()->upload_file
                ) : null,
            ];
        }

        return $data;
    }
}
