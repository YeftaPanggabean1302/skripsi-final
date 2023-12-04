<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Enums\LegalReviewSubmissionStatus;
use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Models\Pks;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Query\JoinClause;
use Illuminate\Support\Facades\DB;

class DraftPksIndexApplication
{
    public function __construct(
        private readonly Pks      $pks,
        private readonly Proposal $proposal,
        private readonly LegalReview $legalReview,
    ) {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * Protection search in query raw & with left join
     * ref: https://www.stackhawk.com/blog/sql-injection-prevention-laravel/
     * ref: https://youtu.be/lRi1-RYnQ7A?t=277
     *
     * @param DataTableRequest $request
     * @param array $additional_status
     * @return Paginator
     */
    public function fetch(DataTableRequest $request, array $additional_status = []): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, [
            'pks.pks_number',
            'pks.status',
            'proposals.title',
            'beneficiaries.company_name',
        ], 'pks.id');

        $queryData = $this->pks
            ->select([
                'pks.id',
                'pks.pks_number',
                'pks.status',
                'proposals.title as proposal_title',
                'proposals.approved_budget as proposal_approved_budget',
                'beneficiaries.company_name as beneficiary_company_name',
                'sectors.name as proposal_sector_name',
                'locations.city as proposal_location_city',
                DB::raw('(SELECT TOP 1 at.upload_file FROM attachments AS at WHERE at.module_id = attachment_sheets.module_id AND at.module_type = attachment_sheets.module_type ORDER BY at.id DESC) AS attachment_sheets_upload_file'),
                DB::raw('(SELECT TOP 1 at.upload_file FROM attachments AS at WHERE at.module_id = attachment_finals.module_id AND at.module_type = attachment_finals.module_type ORDER BY at.id DESC) AS attachment_finals_upload_file'),
            ])
            ->leftJoin('proposals', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('sectors', 'proposals.sector_id', '=', 'sectors.id')
            ->leftJoin('locations', 'proposals.location_id', '=', 'locations.id')
            ->leftJoin('attachments as attachment_sheets', function (JoinClause $join) {
                $join->on('attachment_sheets.module_id', '=', 'pks.id')
                    ->where('attachment_sheets.module_type', '=', Pks::class . '.sheet')
                    ->orderByDesc('attachment_sheets.id');
            })
            ->leftJoin('attachments as attachment_finals', function (JoinClause $join) {
                $join->on('attachment_finals.module_id', '=', 'pks.id')
                    ->where('attachment_finals.module_type', '=', Pks::class . '.final')
                    ->orderByDesc('attachment_finals.id');
            })
            ->when($request->search, function (Builder $query, $search) {
                return $query->where(function ($query) use ($search) {
                    $query
                        ->where('pks.pks_number', 'like', "%{$search}%")
                        ->orWhere('beneficiaries.company_name', 'like', "%{$search}%")
                        ->orWhere('proposals.title', 'like', "%{$search}%")
                        ->orWhere('attachment_sheets.upload_file', 'like', "%{$search}%")
                        ->orWhere('pks.status', 'like', "%{$search}%");
                });
            })
            ->when(
                $request->status,
                fn ($query) => $query->where('pks.status', $request->status),
                fn ($query) => $query->whereIn('pks.status', [...DraftPksStatusEnum::getValues(), ...$additional_status])
            )
            ->groupBy([
                'pks.id',
                'pks.pks_number',
                'pks.status',
                'proposals.title',
                'proposals.approved_budget',
                'beneficiaries.company_name',
                'sectors.name',
                'locations.city',
                'attachment_sheets.module_id',
                'attachment_sheets.module_type',
                'attachment_finals.module_id',
                'attachment_finals.module_type',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Fetching data beneficiary documents by proposal_id
     *
     * @param DataTableRequest $request
     * @param int|null $proposal_id
     * @param array $acceptIds
     * @return Paginator
     */
    public function fetchBeneficiaryDocumentsByProposalId(DataTableRequest $request, ?int $proposal_id, array $acceptIds = [], bool $is_detail = false): Paginator
    {
        $queryData = $this->proposal
            ->select([
                'support_documents.id as support_document_id',
                'proposals.id as proposals_id',
                'beneficiary_documents.id as beneficiary_documents_id',
                'support_documents.name as support_documents_name',
                // Get single data for the last ID of attachments
                DB::raw('(SELECT TOP 1 at.upload_file FROM attachments AS at WHERE at.module_id = attachments.module_id AND at.module_type = attachments.module_type ORDER BY at.id DESC) AS attachments_upload_file'),
            ])
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('beneficiary_documents', 'beneficiary_documents.beneficiary_id', '=', 'beneficiaries.id')
            ->rightJoin('support_documents', 'beneficiary_documents.support_document_id', '=', 'support_documents.id')
            ->leftJoin('attachments', function (JoinClause $join) {
                return $join->on('attachments.module_id', '=', 'beneficiary_documents.id')
                    ->where('attachments.module_type', '=', BeneficiaryDocument::class);
            })
            ->rightJoin('beneficiary_document_pks', function (JoinClause $join) use ($request) {
                return $join->on('beneficiary_document_pks.beneficiary_document_id', '=', 'beneficiary_documents.id')
                    ->when($request->route('id'), function (JoinClause $join) use ($request) {
                        return $join->where('beneficiary_document_pks.pks_id', '=', $request->route('id'));
                    });
            })
            ->where('proposals.phase', ProposalPhaseType::DONE)
            ->where('proposals.id', $proposal_id)
            ->where('beneficiary_documents.deleted_at', null)
            ->when(count($acceptIds) > 0, function (Builder $query) use ($acceptIds) {
                return $query->whereIn('beneficiary_documents.id', $acceptIds);
            })
            ->groupBy([
                'support_documents.id',
                'proposals.id',
                'beneficiary_documents.id',
                'support_documents.name',
                'attachments.module_id',
                'attachments.module_type',
            ])
            ->orderByDesc('proposals.id');

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Menampilkan data draft PKS yang belum di assign ke pengajuan legal review semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetchHasBeenAssign(DataTableRequest $request): Paginator
    {
        $queryData = $this->pks
            ->select([
                'pks.id',
                'pks.pks_number',
                'pks.status as pks_status',
                'proposals.title as proposal_title',
                'beneficiaries.company_name as beneficiary_company_name',
                'sectors.name as proposal_sector_name',
                'locations.city as proposal_location_city',
                'proposals.approved_budget as proposal_approved_budget',
            ])
            ->leftJoin('legal_review_submission_pks_user', 'pks.id', '=', 'legal_review_submission_pks_user.pks_id')
            ->leftJoin('legal_review_submissions', 'legal_review_submission_pks_user.legal_review_submission_id', '=', 'legal_review_submissions.id')
            ->leftJoin('proposals', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('sectors', 'proposals.sector_id', '=', 'sectors.id')
            ->leftJoin('locations', 'proposals.location_id', '=', 'locations.id')
            ->where('pks.status', DraftPksStatusEnum::LEGAL_REVIEW_REQUEST)
            ->where(function (Builder $query) {
                $query
                    ->where('legal_review_submissions.status', LegalReviewSubmissionStatus::DRAFT)
                    ->orWhereNull('legal_review_submissions.status');
            })
            ->orderByDesc('pks.id');

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Menampilkan tabel list legal review attachment additional files di halaman detail pks
     *
     * @param DataTableRequest $request
     * @param int $pks_id
     * @return Paginator
     */
    public function fetchLegalReviewAdditionalFiles(DataTableRequest $request, int $pks_id): Paginator
    {
        $legalReview = $this->legalReview
            ->with('attachmentAdditionals')
            ->where('pks_id', $pks_id)
            ->where('status', LegalReviewStatus::PROCESS_UPDATE_PKS)
            ->first();

        $queryData = $legalReview->attachmentAdditionals();

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
