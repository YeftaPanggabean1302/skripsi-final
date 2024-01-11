<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\LegalReview;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use Illuminate\Database\Query\JoinClause;
use Illuminate\Support\Facades\DB;

class LegalReviewIndexApplication
{
    public function __construct(private readonly LegalReview $legalReview)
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
        $sort = getValueOrDefault($request->sort, [
            'legal_reviews.legal_review_number',
            'legal_reviews.status',
            'proposals.proposal_number',
        ], 'legal_reviews.id');

        $queryData = DB::table('legal_reviews')
            ->select([
                'legal_reviews.id',
                'legal_reviews.legal_review_number',
                'legal_reviews.status',
                'proposals.proposal_number',
                'attachment_sheets.upload_file as attachments_sheet_upload_file',
                'attachment_finals.upload_file as attachments_final_upload_file',
            ])
            ->leftJoin('pks', 'legal_reviews.pks_id', '=', 'pks.id')
            ->leftJoin('proposals', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('attachments as attachment_sheets', function (JoinClause $join) {
                $join->on('attachment_sheets.module_id', '=', 'legal_reviews.id')
                    ->where('attachment_sheets.module_type', '=', LegalReview::class . '.sheet')
                    ->where('attachment_sheets.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = legal_reviews.id AND module_type = \''.LegalReview::class.'.sheet\' ORDER BY id DESC)'));
            })
            ->leftJoin('attachments as attachment_finals', function (JoinClause $join) {
                $join->on('attachment_finals.module_id', '=', 'legal_reviews.id')
                    ->where('attachment_finals.module_type', '=', LegalReview::class . '.final')
                    ->where('attachment_finals.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = legal_reviews.id AND module_type = \''.LegalReview::class.'.final\' ORDER BY id DESC)'));
            })
            ->when($request->search, function ($query, $search) {
                return $query->where(function ($query) use ($search) {
                    $query
                        ->where('legal_reviews.legal_review_number', 'like', "%{$search}%")
                        ->orWhere('proposals.proposal_number', 'like', "%{$search}%");
                });
            })
            ->when($request->status, function ($query, $status) {
                return $query->where('legal_reviews.status', $status);
            })
            ->whereNull('legal_reviews.deleted_at')
            ->groupBy([
                'legal_reviews.id',
                'legal_reviews.legal_review_number',
                'legal_reviews.status',
                'proposals.proposal_number',
                'attachment_sheets.upload_file',
                'attachment_finals.upload_file',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
