<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use Illuminate\Support\Facades\DB;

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
        $sort = getValueOrDefault($request->sort, [
            'legal_review_submissions.submission_number',
            'legal_review_submissions.description',
            'legal_review_submissions.count',
            'legal_review_submissions.status',
        ], 'legal_review_submissions.id');

        $queryData = $this->legalReviewSubmission
            ->select([
                'legal_review_submissions.id',
                'legal_review_submissions.submission_number',
                'legal_review_submissions.description',
                'legal_review_submissions.count',
                'legal_review_submissions.status',
                DB::raw('(SELECT TOP 1 at.upload_file FROM attachments AS at WHERE at.module_id = attachments_sheet.module_id AND at.module_type = attachments_sheet.module_type ORDER BY at.id DESC) AS attachments_sheet_upload_file'),
                DB::raw('(SELECT TOP 1 at.upload_file FROM attachments AS at WHERE at.module_id = attachments_final.module_id AND at.module_type = attachments_final.module_type ORDER BY at.id DESC) AS attachments_final_upload_file'),
            ])
            ->leftJoin("attachments as attachments_sheet", function ($join) {
                $join->on('attachments_sheet.module_id', '=', 'legal_review_submissions.id')
                    ->where('attachments_sheet.module_type', '=', LegalReviewSubmission::class . '.sheet');
            })
            ->leftJoin("attachments as attachments_final", function ($join) {
                $join->on('attachments_final.module_id', '=', 'legal_review_submissions.id')
                    ->where('attachments_final.module_type', '=', LegalReviewSubmission::class . '.final');
            })
            ->when($request->search, function ($query, $search) {
                return $query->where(function ($query) use ($search) {
                    $query
                        ->where('legal_review_submissions.submission_number', 'like', "%{$search}%")
                        ->orWhere('legal_review_submissions.description', 'like', "%{$search}%");
                });
            })
            ->when($request->status, function ($query, $status) {
                return $query->where('legal_review_submissions.status', $status);
            })
            ->groupBy([
                'legal_review_submissions.id',
                'legal_review_submissions.submission_number',
                'legal_review_submissions.description',
                'legal_review_submissions.count',
                'legal_review_submissions.status',
                'attachments_sheet.module_type',
                'attachments_sheet.module_id',
                'attachments_final.module_type',
                'attachments_final.module_id',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
