<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\Transaction\Models\Pks;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class DraftPksIndexApplication
{
    public function __construct(
        private readonly Pks      $pks,
        private readonly Proposal $proposal,
    )
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * Protection search in query raw & with left join
     * ref: https://www.stackhawk.com/blog/sql-injection-prevention-laravel/
     * ref: https://youtu.be/lRi1-RYnQ7A?t=277
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, ['pks_number'], 'id');

        $queryData = $this->pks
            ->select([
                'pks.*',
                'beneficiaries.company_name as beneficiary_company_name',
                'proposals.title as proposal_title',
                'attachment_sheets.upload_file as attachment_sheets_upload_file',
            ])
            ->leftJoin('proposals', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('attachments as attachment_sheets', function ($join) {
                $join->on('attachment_sheets.module_id', '=', 'pks.id')
                    ->where('attachment_sheets.module_type', '=', Pks::class . '.sheet')
                    ->orderByDesc('attachment_sheets.id');
            })
            ->when($request->search, function ($query, $search) {
                return $query
                    ->where('pks_number', 'like', "%{$search}%")
                    ->where('beneficiaries.company_name', 'like', "%{$search}%")
                    ->where('proposals.title', 'like', "%{$search}%")
                    ->where('attachment_sheets.upload_file', 'like', "%{$search}%")
                    ->where('status', 'like', "%{$search}%");
            })
            ->whereIn('status', DraftPksStatusEnum::getValues())
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Fetching data beneficiary documents by proposal_id
     *
     * @param DataTableRequest $request
     * @param int|string|null $proposal_id
     * @param array $acceptIds
     * @return Paginator
     */
    public function fetchBeneficiaryDocumentsByProposalId(DataTableRequest $request, int|string|null $proposal_id, array $acceptIds = []): Paginator
    {
        $queryData = $this->proposal
            ->select([
                'beneficiary_documents.id as beneficiary_documents_id',
                'support_documents.name as support_documents_name',
                'attachments.upload_file as attachments_upload_file',
            ])
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('beneficiary_documents', 'beneficiary_documents.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('support_documents', 'beneficiary_documents.support_document_id', '=', 'support_documents.id')
            ->leftJoin('attachments', function ($join) {
                $join->on('attachments.module_id', '=', 'beneficiary_documents.id')
                    ->where('attachments.module_type', '=', BeneficiaryDocument::class)
                    ->orderByDesc('attachments.id');
            })
            ->where('proposals.phase', ProposalPhaseType::DONE)
            ->where('proposals.id', $proposal_id)
            ->when(count($acceptIds) > 0, function ($query) use ($acceptIds) {
                return $query->whereIn('beneficiary_documents.id', $acceptIds);
            })
            ->orderByDesc('proposals.id');

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
