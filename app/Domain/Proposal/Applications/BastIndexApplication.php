<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\Bast;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use Illuminate\Support\Facades\DB;

class BastIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'basts.bast_number',
        'basts.company_name',
        'basts.secondary_party'
    ];

    public function __construct(private Bast $bast)
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * Protection search in query raw
     * ref: https://www.stackhawk.com/blog/sql-injection-prevention-laravel/
     * ref: https://youtu.be/lRi1-RYnQ7A?t=277
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'basts.id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = DB::table('basts')
            ->select([
                'basts.id',
                'basts.bast_number',
                'basts.company_name',
                'basts.secondary_party',
                'basts.status',
                'attachment_file.upload_file as upload_file',
            ])
            ->leftJoin('attachments as attachment_file', function (\Illuminate\Database\Query\JoinClause $join) {
                $join->on('attachment_file.module_id', '=', 'basts.id')
                    ->where('attachment_file.module_type', '=', Bast::class)
                    ->where('attachment_file.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = basts.id AND module_type = \''.Bast::class.'\' ORDER BY id DESC)'));
            })
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->status, fn($query, $status) => $query->orWhere('basts.status', $status))
            ->whereNull('basts.deleted_at')
            ->groupBy([
                'basts.id',
                'basts.bast_number',
                'basts.company_name',
                'basts.secondary_party',
                'basts.status',
                'attachment_file.upload_file',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
