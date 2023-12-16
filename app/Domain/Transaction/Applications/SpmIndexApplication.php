<?php

namespace App\Domain\Transaction\Applications;

use App\Shareds\Paginator;
use App\Domain\Transaction\Models\Spm;
use App\Http\Requests\DataTableRequest;
use Illuminate\Support\Facades\DB;

class SpmIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'spms.spm_number',
        'spms.beneficiary_name',
        'spms.payment_amount',
    ];

    public function __construct(private readonly Spm $spm)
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
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'spms.id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = DB::table('spms')
            ->select([
                'spms.id',
                'spms.spm_number',
                'spms.beneficiary_name',
                'spms.payment_amount',
                'spms.status',
                'attachment_file.upload_file as upload_file',
            ])
            ->leftJoin('attachments as attachment_file', function (\Illuminate\Database\Query\JoinClause $join) {
                $join->on('attachment_file.module_id', '=', 'spms.id')
                    ->where('attachment_file.module_type', '=', Spm::class)
                    ->where('attachment_file.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = spms.id AND module_type = \''.Spm::class.'\' ORDER BY id DESC)'));
            })
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->status, fn($query, $status) => $query->orWhere('spms.status', $status))
            ->whereNull('spms.deleted_at')
            ->groupBy([
                'spms.id',
                'spms.spm_number',
                'spms.beneficiary_name',
                'spms.payment_amount',
                'spms.status',
                'attachment_file.upload_file',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
