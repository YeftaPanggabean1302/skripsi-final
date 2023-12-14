<?php

namespace App\Domain\Transaction\Applications;

use App\Domain\Transaction\Enums\DraftPksStatusEnum;
use App\Domain\Transaction\Models\Pks;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;
use Illuminate\Database\Query\JoinClause;
use Illuminate\Support\Facades\DB;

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
        $sort = getValueOrDefault($request->sort, ['pks.pks_number'], 'pks.id');

        $queryData = DB::table('pks')
            ->select([
                'pks.id',
                'pks.pks_number',
                'pks.status',
                'beneficiaries.company_name as beneficiary_company_name',
                'proposals.title as proposal_title',
                'proposals.approved_budget as proposal_approved_budget',
                'attachment_sheets.upload_file as attachment_sheets_upload_file',
                'attachment_finals.upload_file as attachment_finals_upload_file',
            ])
            ->leftJoin('proposals', 'pks.proposal_id', '=', 'proposals.id')
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('attachments as attachment_sheets', function (JoinClause $join) {
                $join->on('attachment_sheets.module_id', '=', 'pks.id')
                    ->where('attachment_sheets.module_type', '=', Pks::class . '.sheet')
                    ->where('attachment_sheets.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = pks.id AND module_type = \''.Pks::class.'.sheet\' ORDER BY id DESC)'));
            })
            ->leftJoin('attachments as attachment_finals', function (JoinClause $join) {
                $join->on('attachment_finals.module_id', '=', 'pks.id')
                    ->where('attachment_finals.module_type', '=', Pks::class . '.final')
                    ->where('attachment_finals.id', DB::raw('(SELECT TOP 1 id FROM attachments WHERE module_id = pks.id AND module_type = \''.Pks::class.'.final\' ORDER BY id DESC)'));
            })
            ->when($request->search, function ($query, $search) {
                return $query->where(function ($query) use ($search) {
                    $query
                        ->where('pks.pks_number', 'like', "%{$search}%")
                        ->orWhere('beneficiaries.company_name', 'like', "%{$search}%")
                        ->orWhere('proposals.title', 'like', "%{$search}%")
                        ->orWhere('attachment_sheets.upload_file', 'like', "%{$search}%")
                        ->orWhere('pks.status', 'like', "%{$search}%");
                });
            })
            ->when(
                $request->status,
                fn ($query) => $query->where('pks.status', $request->status),
                fn ($query) => $query->whereNotIn('pks.status', DraftPksStatusEnum::getValues())
            )
            ->whereNull('pks.deleted_at')
            ->groupBy([
                'pks.id',
                'pks.pks_number',
                'pks.status',
                'beneficiaries.company_name',
                'proposals.title',
                'proposals.approved_budget',
                'attachment_sheets.upload_file',
                'attachment_finals.upload_file',
            ])
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
