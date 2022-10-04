<?php

namespace App\Domain\Transaction\Applications;

use App\Shareds\Paginator;
use App\Domain\Transaction\Models\Spm;
use App\Http\Requests\DataTableRequest;

class SpmIndexApplication
{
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
        $sort = getValueOrDefault($request->sort, ['spm_number'], 'id');

        $queryData = $this->spm
            ->select([
                'spms.*',
            ])
            ->leftJoin('attachments as attachment', function ($join) {
                $join->on('attachment.module_id', '=', 'spms.id')
                    ->where('attachment.module_type', '=', Spm::class)
                    ->orderByDesc('attachment.id');
            })
            ->when($request->search, function ($query, $search) {
                return $query
                    ->where('spms.spm_number', 'like', "%{$search}%")
                    ->orWhere('spms.beneficiary_name', 'like', "%{$search}%")
                    ->orWhere('spms.status', 'like', "%{$search}%");
            })
            ->when($request->status, fn($query, $status) => $query->where('status', $status))
            ->orderBy($sort, $order);

            
        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
