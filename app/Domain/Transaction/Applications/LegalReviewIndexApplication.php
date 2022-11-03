<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\LegalReview;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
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
        ], 'id');

        $queryData = $this->legalReview
            ->distinct()
            ->select([
                'legal_reviews.*',
                'proposals.proposal_number',
                DB::raw('(SELECT TOP 1 at.upload_file FROM attachments AS at WHERE at.module_id = attachments_sheet.module_id AND at.module_type = attachments_sheet.module_type ORDER BY at.id DESC) AS attachments_sheet_upload_file'),
            ])
            ->leftJoin('pks', 'legal_reviews.pks_id', '=', 'pks.id')
            ->leftJoin('proposals', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('attachments as attachments_sheet', function ($join) {
                $join->on('attachments_sheet.module_id', '=', 'legal_reviews.id')
                    ->where('attachments_sheet.module_type', '=', LegalReview::class . '.sheet');
            })
            ->when($request->search, function ($query, $search) {
                return $query->where(function ($query) use ($search) {
                    $query
                        ->where('legal_reviews.legal_review_number', 'like', "%{$search}%")
                        ->orWhere('proposals.proposal_number', 'like', "%{$search}%")
                        ->orWhere('attachments_sheet.upload_file', 'like', "%{$search}%");
                });
            })
            ->when($request->status, function ($query, $status) {
                return $query->where('legal_reviews.status', $status);
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
