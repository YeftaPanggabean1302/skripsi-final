<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\Location;
use App\Shareds\BaseService;

class LocationService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['createdBy', 'updatedBy', 'deletedBy'];

    public function __construct(private Location $location)
    {
        parent::__construct($location);
    }

    public function search(string $keyword)
    {
        $search_columns = [ 'village', 'district', 'city', 'province', 'postal_code'];

        $locations = $this->location->when($keyword, function ($query, $keyword) use ($search_columns) {
                $splitJoin = implode("], ' ', [", $search_columns);
                $concat = "concat([" . $splitJoin . "], ' ')";

                return $query->whereRaw("{$concat} like '%{$keyword}%'");
            })
            ->take(5)
            ->get();

        // TODO: tampilkan list wilayah dengan respon [{label: '', value: ''}, ...]
        // return $locations->map();
    }
}
