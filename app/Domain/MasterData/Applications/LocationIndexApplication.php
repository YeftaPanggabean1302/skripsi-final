<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Location;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class LocationIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'village',
        'district',
        'city',
        'province',
        'postal_code',
        'region',
    ];

    public function __construct(public Location $location)
    {
    }

    /**
     * Menampilkan data semua lokasi berdasarkan request sort dan search
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);
        $queryData = $this->location
            ->when($request->search, fn($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->provinsi, function ($query, $search) {
                return $query->where("province", "=", "$search");
            })
            ->when($request->kota, function ($query, $search) {
                return $query->where("city", "=", "$search");
            })
            ->when($request->kecamatan, function ($query, $search) {
                return $query->where("district", "=", "$search");
            })
            ->when($request->created_by, function ($query, $search) {
                return $query->where("created_by", "=", "$search");
            })
            ->when($request->region, function ($query, $search) {
                return $query->where("region", "=", "$search");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Fungsi ini untuk mengirim data provinsi berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function provinceOptions(): array
    {
        return convertToSelectOptions(
            $this->location->distinct()->select('province')->get()
                ->pluck('province')
                ->sort()
                ->values()
                ->toArray()
        );
    }
}
