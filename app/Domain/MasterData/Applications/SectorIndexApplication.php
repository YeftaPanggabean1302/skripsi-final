<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class SectorIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'is_active',
    ];

    public function __construct(public Sector $sector)
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);

        $queryData = $this->sector
            ->when($request->search, fn($query, $search) => $query->whereRaw("${$concat} like '%{$search}%'"))
            ->when($request->year, fn($query, $year) => $query->orWhere('year', $year))
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Fungsi ini untuk mengirim data tahun berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function yearOptions(): array
    {
        return convertToSelectOptions(
            $this->sector->get()
                ->pluck('year')
                ->unique()
                ->sort()
                ->values()
                ->toArray()
        );
    }
}
