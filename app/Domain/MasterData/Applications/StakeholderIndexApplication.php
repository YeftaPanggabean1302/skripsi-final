<?php

namespace App\Domain\MasterData\Applications;

use App\Domain\MasterData\Models\Stakeholder;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class StakeholderIndexApplication
{
    public const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'proposer',
        'department',
        'directorate',
        'scr_division',
        'institution',
    ];

    public function __construct(private readonly Stakeholder $stakeholder)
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

        $queryData = $this->stakeholder
            ->when($request->search, fn ($query, $search) => $query->whereRaw("{$concat} like '%{$search}%'"))
            ->when($request->department, function ($query, $department) {
                return $query->where('department', '=', "$department");
            })
            ->when($request->directorate, function ($query, $directorate) {
                return $query->where('directorate', '=', "$directorate");
            })
            ->when($request->scr_division, function ($query, $scrDivision) {
                return $query->where('scr_division', '=', "$scrDivision");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }

    /**
     * Fungsi ini untuk mengirim data department berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function departmentList(): array
    {
        return convertToSelectOptions(
            $this->stakeholder->get()
            ->pluck('department')
            ->unique()
            ->sort()
            ->values()
            ->toArray()
        );
    }

    /**
     * Fungsi ini untuk mengirim data direktorat berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function directorateList(): array
    {
        return convertToSelectOptions(
            $this->stakeholder->get()
            ->pluck('directorate')
            ->unique()
            ->sort()
            ->values()
            ->toArray()
        );
    }

    /**
     * Fungsi ini untuk mengirim data divisi berdasarkan data yang tersedia
     * agar dapat di jadikan filter pada halaman index
     *
     * @return array
     */
    public function scrDivisionList(): array
    {
        return convertToSelectOptions(
            $this->stakeholder->get()
            ->pluck('scr_division')
            ->unique()
            ->sort()
            ->values()
            ->toArray()
        );
    }
}
