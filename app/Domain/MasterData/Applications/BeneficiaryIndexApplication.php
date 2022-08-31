<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Beneficiary;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class BeneficiaryIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'company_name',
        'address',
        'pic_name1',
        'pic_name2',
        'bank_name',
    ];

    public function __construct(public Beneficiary $beneficiary)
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
        $companyName = $request->company_name;

        $queryData = $this->beneficiary
            ->when($request->search, function ($query, $search) {
                $splitJoin = implode("], ' ', [", self::ALLOW_TO_SORT_AND_SEARCH);
                $concat = "concat([" . $splitJoin . "], ' ')";
                return $query->whereRaw("{$concat} like '%{$search}%'");
            })
            ->when($companyName, function($query, $companyName){
                return $query->where('company_name', 'like', "%{$companyName}%");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
