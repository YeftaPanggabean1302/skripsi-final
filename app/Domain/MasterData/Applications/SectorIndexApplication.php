<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Sector;
use App\Shareds\Paginator;
use Illuminate\Http\Request;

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
     * @param Request $request
     * @return Paginator
     */
    public function fetch(Request $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->sector
            ->when($request->search, function ($query, $search) {
                $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);
                return $query->whereRaw("${$concat} like '%{$search}%'");
            })
            ->when($request->year, function ($query, $year) {
                return $query->orWhere('year', $year);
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
