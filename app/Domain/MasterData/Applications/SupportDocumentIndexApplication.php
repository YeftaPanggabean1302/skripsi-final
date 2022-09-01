<?php

namespace App\Domain\MasterData\Applications;

use App\Shareds\Paginator;
use Illuminate\Http\Request;
use App\Domain\MasterData\Models\SupportDocument;

class SupportDocumentIndexApplication
{
    const ALLOW_TO_SORT_AND_SEARCH = [
        'name',
        'module',
    ];

    public function __construct(public SupportDocument $supportDocument)
    {
    }

    /**
     * Menampilkan data semua dokumen pendukung berdasarkan request sort dan search
     *
     * @param Request $request
     * @return Paginator
     */
    public function fetch(Request $request): Paginator
    {

        $module = $request->module;
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, self::ALLOW_TO_SORT_AND_SEARCH, 'id');
        $module = $request->module;

        $queryData = $this->supportDocument->when($request->search, function ($query, $search) {
            $splitJoin = implode("], ' ', [", self::ALLOW_TO_SORT_AND_SEARCH);
            $concat = "concat([" . $splitJoin . "], ' ')";
            return $query->whereRaw("{$concat} like '%{$search}%'");
        })->when($module, function($query, $module) {
            return $query->where('module', 'like', "%{$module}%");
        })
        ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
