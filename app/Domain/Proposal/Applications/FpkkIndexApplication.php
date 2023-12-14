<?php

namespace App\Domain\Proposal\Applications;

use App\Shareds\Paginator;
use App\Domain\Proposal\Models\Fpkk;
use App\Http\Requests\DataTableRequest;
use Illuminate\Support\Facades\DB;

class FpkkIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'fpkks.fpkk_number',
        'fpkks.activity_name',
        'fpkks.status',
    ];

    public function __construct(public Fpkk $fpkk)
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * Protection search in query raw
     * ref: https://www.stackhawk.com/blog/sql-injection-prevention-laravel/
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'fpkks.id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = DB::table('fpkks')
            ->select([
                'fpkks.id',
                'fpkks.fpkk_number',
                'fpkks.activity_name',
                'fpkks.status',
                'attachment_file.upload_file as upload_file',
            ])
            ->leftJoin('attachments as attachment_file', function (\Illuminate\Database\Query\JoinClause $join) {
                $join->on('attachment_file.module_id', '=', 'fpkks.id')
                    ->where('attachment_file.module_type', '=', Fpkk::class)
                    ->where('attachment_file.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = fpkks.id AND module_type = \''.Fpkk::class.'\' ORDER BY id DESC)'));
            })
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->status, fn($query, $status) => $query->orWhere('fpkks.status', $status))
            ->whereNull('fpkks.deleted_at')
            ->groupBy([
                'fpkks.id',
                'fpkks.fpkk_number',
                'fpkks.activity_name',
                'fpkks.status',
                'attachment_file.upload_file',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
