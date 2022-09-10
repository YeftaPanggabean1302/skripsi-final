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

        $queryData = $this->beneficiary
            ->when($request->search, function ($query, $search) {
                $concat = resolveConcat(self::ALLOW_TO_SORT_AND_SEARCH);
                return $query->whereRaw("{$concat} like '%{$search}%'");
            })
            ->when($request->company_name, function($query, $company_name){
                return $query->orWhere('company_name', 'like', "%{$company_name}%");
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
    public function companyNameOptions(): array
    {
        return convertToSelectOptions(
            $this->beneficiary->get()
                ->pluck('company_name')
                ->unique()
                ->sort()
                ->values()
                ->toArray()
        );
    }
}
