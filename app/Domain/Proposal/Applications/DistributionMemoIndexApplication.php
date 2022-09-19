<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\Proposal\Models\DistributionMemo;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class DistributionMemoIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'memo_number',
        'batch',
        'year',
        'status'
    ];

    public function __construct(private DistributionMemo $distributionMemo)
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
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->distributionMemo
            ->with('attachments')
            ->when($request->search, function ($query, $search) {
                $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);
                return $query->whereRaw("{$concat} like '%{$search}%'");    
            })
            ->when($request->status, function($query, $request) {
                return $query->where('status', 'like', "%{$request['status']}%");
            })
            ->when($request->year, function($query, $request) {
                return $query->where('year', 'like', "%{$request['year']}%");
            })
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
            $this->distributionMemo->get()
                ->pluck('year')
                ->unique()
                ->sort()
                ->values()
                ->toArray()
        );
    }
}
