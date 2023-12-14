<?php

namespace App\Domain\Transaction\Applications;

use App\Shareds\Paginator;
use Illuminate\Support\Facades\DB;
use App\Http\Requests\DataTableRequest;
use Illuminate\Database\Query\JoinClause;
use App\Domain\Transaction\Models\LegalReviewSubmission;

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

        $queryData = DB::table('legal_review_submissions')
            ->select([
                'legal_review_submissions.id',
                'legal_review_submissions.submission_number',
                'legal_review_submissions.description',
                'legal_review_submissions.count',
                'legal_review_submissions.status',
                'attachment_sheets.upload_file as attachments_sheet_upload_file',
                'attachment_finals.upload_file as attachments_final_upload_file',
            ])
            ->leftJoin('attachments as attachment_sheets', function (JoinClause $join) {
                $join->on('attachment_sheets.module_id', '=', 'legal_review_submissions.id')
                    ->where('attachment_sheets.module_type', '=', LegalReviewSubmission::class . '.sheet')
                    ->where('attachment_sheets.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = legal_review_submissions.id AND module_type = \''.LegalReviewSubmission::class.'.sheet\' ORDER BY id DESC)'));
            })
            ->leftJoin('attachments as attachment_finals', function (JoinClause $join) {
                $join->on('attachment_finals.module_id', '=', 'legal_review_submissions.id')
                    ->where('attachment_finals.module_type', '=', LegalReviewSubmission::class . '.final')
                    ->where('attachment_finals.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = legal_review_submissions.id AND module_type = \''.LegalReviewSubmission::class.'.final\' ORDER BY id DESC)'));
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
            ->whereNull('legal_review_submissions.deleted_at')
            ->groupBy([
                'legal_review_submissions.id',
                'legal_review_submissions.submission_number',
                'legal_review_submissions.description',
                'legal_review_submissions.count',
                'legal_review_submissions.status',
                'attachment_sheets.upload_file',
                'attachment_finals.upload_file',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
