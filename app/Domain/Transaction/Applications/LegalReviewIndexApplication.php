<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\LegalReview;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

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
        $sort = getValueOrDefault($request->sort, ['legal_review_number'], 'id');

        $queryData = $this->legalReview
            ->select([
                'legal_reviews.*',
                'proposals.proposal_number',
                'attachments.upload_file as attachments_upload_file',
            ])
            ->leftJoin('pks', 'legal_reviews.pks_id', '=', 'pks.id')
            ->leftJoin('proposals', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('attachments', function ($join) {
                $join->on('attachments.module_id', '=', 'legal_reviews.id')
                    ->where('attachments.module_type', '=', LegalReview::class)
                    ->orderByDesc('attachments.id');
            })
            ->when($request->search, function ($query, $search) {
                return $query
                    ->where('legal_reviews.legal_review_number', 'like', "%{$search}%")
                    ->where('proposals.number', 'like', "%{$search}%")
                    ->where('attachments.upload_file', 'like', "%{$search}%")
                    ->where('status', 'like', "%{$search}%");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
