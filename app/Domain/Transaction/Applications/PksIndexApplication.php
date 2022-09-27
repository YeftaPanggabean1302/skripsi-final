<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Models\Pks;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class PksIndexApplication
{
    public function __construct(private readonly Pks $pks)
    {
    }

    /**
     * Menampilkan data semua berdasarkan request sort dan search
     *
     * Protection search in query raw & with left join
     * ref: https://www.stackhawk.com/blog/sql-injection-prevention-laravel/
     * ref: https://youtu.be/lRi1-RYnQ7A?t=277
     *
     * @param DataTableRequest $request
     * @return Paginator
     */
    public function fetch(DataTableRequest $request): Paginator
    {
        $order = getValueOrDefault($request->order, ['desc', 'asc'], 'desc');
        $sort = getValueOrDefault($request->sort, ['pks_number'], 'id');

        $queryData = $this->pks
            ->select([
                'pks.*',
                'beneficiaries.company_name as beneficiary_company_name',
                'proposals.title as proposal_title',
                'attachments_sheet.upload_file as attachment_sheet_upload_file',
            ])
            ->leftJoin('proposals', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('attachments as attachments_sheet', function ($join) {
                $join->on('attachments_sheet.module_id', '=', 'pks.id')
                    ->where('attachments_sheet.module_type', '=', Pks::class . '.sheet');
            })
            ->when($request->search, function ($query, $search) {
                return $query
                    ->where('pks_number', 'like', "%{$search}%")
                    ->where('beneficiaries.company_name', 'like', "%{$search}%")
                    ->where('proposals.title', 'like', "%{$search}%")
                    ->where('attachments_sheet.upload_file', 'like', "%{$search}%")
                    ->where('status', 'like', "%{$search}%");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
