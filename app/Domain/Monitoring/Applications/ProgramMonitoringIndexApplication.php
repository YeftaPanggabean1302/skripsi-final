<?php

namespace App\Domain\Monitoring\Applications;

use App\Domain\Monitoring\Models\ProgramMonitoring;
use App\Http\Requests\DataTableRequest;
use App\Shareds\Paginator;

class ProgramMonitoringIndexApplication
{
    public function __construct(
        private readonly ProgramMonitoring $programMonitoring,
    )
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
        $sort = getValueOrDefault($request->sort, ['progress'], 'id');

        $queryData = $this->programMonitoring
            ->select([
                'program_monitorings.*',
                'proposals.proposal_number',
                'proposals.title as proposal_title',
                'beneficiaries.company_name',
                'users.name as user_name',
                'attachments.upload_file as attachments_upload_file',
            ])
            ->leftJoin('proposals', 'program_monitorings.proposal_id', '=', 'proposals.id')
            ->leftJoin('beneficiaries', 'proposals.beneficiary_id', '=', 'beneficiaries.id')
            ->leftJoin('users', 'program_monitorings.created_by', '=', 'users.id')
            ->leftJoin('attachments', function ($join) {
                $join->on('attachments.module_id', '=', 'program_monitorings.id')
                    ->where('attachments.module_type', '=', ProgramMonitoring::class)
                    ->orderByDesc('attachments.id');
            })
            ->when($request->search, function ($query, $search) {
                return $query
                    ->where('progress', 'like', "%{$search}%")
                    ->where('proposals.proposal_number', 'like', "%{$search}%")
                    ->where('proposals.title', 'like', "%{$search}%")
                    ->where('beneficiaries.company_name', 'like', "%{$search}%")
                    ->where('users.name', 'like', "%{$search}%")
                    ->where('attachments.upload_file', 'like', "%{$search}%");
            })
            ->orderBy($sort, $order);

        return Paginator::paginate($queryData, $request->page, $request->per_page);
    }
}
