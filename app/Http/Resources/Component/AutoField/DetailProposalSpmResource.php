<?php

namespace App\Http\Resources\Component\AutoField;

use Illuminate\Http\Request;
use App\Domain\Transaction\Models\Spm;
use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Resources\Json\JsonResource;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use App\Domain\Proposal\Enums\ProposalType;

class DetailProposalSpmResource extends JsonResource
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
     * @param  Request  $request
     * @return array|Arrayable|\JsonSerializable
     */
    public function toArray($request): array|\JsonSerializable|Arrayable
    {
        $attachmentData = $this->getCorrectAttachmentData();

        return [
            'proposal_id' => $this->id,
            'proposal_name' => $this->proposal_number . ' - ' . $this->title,
            'payment_amount' => $attachmentData['fpkk_allocated_budget'],
            'beneficiary' => [
                'id' => $this->beneficiary?->id ?? null,
                'company_name' => $this->beneficiary?->company_name ?? '-',
                'bank_ref_name' => $this->beneficiary?->bank_ref_name ?? '-',
                'bank_name' => $this->beneficiary?->bank_name ?? '-',
                'bank_account_number' => $this->beneficiary?->bank_account_number ?? '-',
                'bank_branch_office' => $this->beneficiary?->bank_branch_office ?? '-',
            ],

            'assessment_attachment' => $this->whenLoaded('assessment', attachmentResource($this->assessment->attachments()->first()->upload_file)),
            'pks_attachment' => $this->whenLoaded('pks', $attachmentData['pks_attachment']),
            'fpkk_attachment' => $this->whenLoaded('fpkk', $attachmentData['fpkk_attachment']),
            'bast_attachment' => $this->whenLoaded('bast', $attachmentData['bast_attachment']),
            'distribution_memo_attachment' => !empty($attachmentData['distribution_memo_attachment']) ? $this->whenLoaded('proposalMemo', $attachmentData['distribution_memo_attachment']) : null,
            'listBeneficiaryDocuments' => $this->whenLoaded('beneficiary', $this->beneficiaryDocumentResource()),
        ];
    }

    /**
     * Method ini digunakan untuk mendapatkan data beneficiary documents dari beneficiary_id
     * pada tabel proposals
     *
     * @return array
     * @throws \Throwable
     */
    private function beneficiaryDocumentResource(): array
    {
        return $this->beneficiary ? collect($this->beneficiary->beneficiaryDocument()->get())->map(function ($item) {
            return [
                'document_id' => $item->id,
                'document_name' => $item->supportDocument->name,
                'document_attachment' => attachmentResource($item->attachments()->first()->upload_file)
            ];
        })->toArray() : [];
    }

    /**
     * Fungsi ini untuk mengambil data attachment sesuai dengan tahap relasi proposal
     *
     * @return array
     * @throws \Throwable
     */
    public function getCorrectAttachmentData(): array
    {
        $fpkkData = $this->fpkk()->get();
        $bastData = $this->bast()->get();
        $pksData = $this->pks()->get();
        $distributionMemo = $this->proposalMemo()->first()?->distributionMemo()->get();

        $duplicateSpmProposals = Spm::where('proposal_id', $this->id)
            ->latest()
            ->pluck('payment_amount', 'proposal_id')
            ->toArray();

        $duplicateSpmProposalsCount = (count($duplicateSpmProposals) - 1) < 0 ? 0 : count($duplicateSpmProposals);

        if ($this->type == ProposalType::SMI_SHARE) {
            $data = [
                'fpkk_attachment' => attachmentResource(
                    $fpkkData[$duplicateSpmProposalsCount]
                        ->attachments()
                        ->first()
                        ->upload_file
                ),
                'bast_attachment' => null,
                'pks_attachment' => null,
                'fpkk_allocated_budget' => $fpkkData[$duplicateSpmProposalsCount]->allocated_budget,
            ];

            return $data;
        }

        $proposalHasPksCounter = 0;
        if ($duplicateSpmProposalsCount > 0) {
            foreach ($duplicateSpmProposals as $item => $value) {
                if ((int)$value > FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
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
                'fpkk_allocated_budget' => isset($fpkkData[$duplicateSpmProposalsCount]) ? $fpkkData[$duplicateSpmProposalsCount]->allocated_budget : 0,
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
                'fpkk_allocated_budget' => isset($fpkkData[$duplicateSpmProposalsCount]) ? $fpkkData[$duplicateSpmProposalsCount]->allocated_budget : 0,
                'distribution_memo_attachment' => isset($distributionMemo[$duplicateSpmProposalsCount]) ? attachmentResource(
                    $distributionMemo[$duplicateSpmProposalsCount]->attachments->first()->upload_file
                ) : null,
            ];
        }

        return $data;
    }
}
