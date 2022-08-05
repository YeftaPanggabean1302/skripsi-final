<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Location;
use App\Shareds\Paginator;
use Illuminate\Http\Request;

class LocationIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'village',
        'district',
        'city',
        'province',
        'postal_code',
    ];

    public function __construct(public Location $location)
    {
    }

    /**
     * Menampilkan data semua lokasi berdasarkan request sort dan search
     *
     * @param Request $request
     * @return Paginator
     */
    public function fetch(Request $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');

        $queryData = $this->location->when($request->search, function ($query, $search) {
            $concat = "concat([" . implode("], ' ', [", self::ALLOW_TO_SORT_AND_SEARCH) . "]. ' ')";
            return $query->whereRaw("${$concat} like '%{$search}%'");
        })->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
