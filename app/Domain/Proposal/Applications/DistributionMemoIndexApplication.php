<?php

namespace App\Domain\Proposal\Applications;

use App\Shareds\Paginator;
use Illuminate\Support\Facades\DB;
use App\Http\Requests\DataTableRequest;
use App\Domain\Proposal\Models\DistributionMemo;

class DistributionMemoIndexApplication
{
    public function __construct(private DistributionMemo $distributionMemo)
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
            'distribution_memos.memo_number',
            'distribution_memos.batch',
        ], 'distribution_memos.id');

        $queryData = DB::table('distribution_memos')
            ->select([
                'distribution_memos.id',
                'distribution_memos.memo_number',
                'distribution_memos.batch',
                'distribution_memos.year',
                'distribution_memos.status',
                DB::raw('COUNT(proposal_distribution_memos.proposal_id) AS total'),
                'attachment_file.upload_file as upload_file',
            ])
            ->leftJoin('attachments as attachment_file', function (\Illuminate\Database\Query\JoinClause $join) {
                $join->on('attachment_file.module_id', '=', 'distribution_memos.id')
                    ->where('attachment_file.module_type', '=', DistributionMemo::class)
                    ->where('attachment_file.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = distribution_memos.id AND module_type = \''.DistributionMemo::class.'\' ORDER BY id DESC)'));
            })
            ->leftJoin('proposal_distribution_memos', 'proposal_distribution_memos.distribution_memo_id', '=', 'distribution_memos.id')
            ->when($request->search, function ($query, $search) {
                $concat = resolveConcat([
                    'memo_number',
                    'batch',
                    'year',
                ]);
                return $query->whereRaw("{$concat} like '%{$search}%'");
            })
            ->when($request->status, function ($query, $status) {
                return $query->where('distribution_memos.status', $status);
            })
            ->when($request->year, function($query, $year) {
                return $query->where('year', $year);
            })
            ->whereNull('distribution_memos.deleted_at')
            ->groupBy([
                'distribution_memos.id',
                'distribution_memos.memo_number',
                'distribution_memos.batch',
                'distribution_memos.year',
                'distribution_memos.status',
                'attachment_file.upload_file',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Fungsi ini untuk mengirim data tahun berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function yearList(): array
    {
        return convertToSelectOptions(
            $this->distributionMemo->get('year')
                ->pluck('year')
                ->unique()
                ->sort()
                ->values()
                ->toArray()
        );
    }
}
