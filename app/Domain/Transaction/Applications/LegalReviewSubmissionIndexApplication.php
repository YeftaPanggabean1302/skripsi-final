<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class LegalReviewSubmissionIndexApplication
{
    public function __construct(private readonly LegalReviewSubmission $legalReviewSubmission)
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

        $queryData = $this->legalReviewSubmission
            ->select([
                'legal_review_submissions.*',
                'attachments_sheet.upload_file as attachments_sheet_upload_file',
            ])
            ->leftJoin('attachments as attachments_sheet', function ($join) {
                $join->on('attachments_sheet.module_id', '=', 'legal_review_submissions.id')
                    ->where('attachments_sheet.module_type', '=', LegalReviewSubmission::class . '.sheet');
            })
            ->when($request->search, function ($query, $search) {
                return $query
                    ->where('submission_number', 'like', "%{$search}%")
                    ->where('description', 'like', "%{$search}%")
                    ->where('attachments_sheet.upload_file', 'like', "%{$search}%")
                    ->where('status', 'like', "%{$search}%");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
