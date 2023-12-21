<?php

namespace App\Domain\ActivityLog\Services;

use Carbon\Carbon;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Transaction\Applications\SpmCrudApplication;

class SpmLogService
{

    public function __construct(
        private readonly SpmCrudApplication $spmCrudApplication,
    ) {
    }

    /**
     * Get selected spm logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getSpmLogs(int $id): array
    {
        $activities = [];
        $spm = $this->spmCrudApplication->find($id);

        $excludedRoleIds =
            Role::where('name', RoleList::TJSL_STAFF)
            ->orWhere('name', RoleList::DAA_STAFF)
            ->orWhere('name', RoleList::DAA_DIVISION_HEAD)
            ->pluck('id')
            ->toArray();

        $spmPhaseData = $spm->phases()
            ->whereNotIn('role_id', $excludedRoleIds)
            ->where('status', PhaseStatus::APPROVED)
            ->select('approved_by', 'role_id', 'updated_at as date')
            ->latest()
            ->get();

        $spmActivity = $spm->activities()
            ->select('id', 'description', 'causer_id', 'causer_type', 'created_at as date', 'properties')
            ->latest()
            ->take(10)
            ->get();

        $mergedData = collect($spmPhaseData)->merge($spmActivity)->sortByDesc('date');

        foreach ($mergedData as $item) {

            $item->date = Carbon::parse($item->date);

            if ($item->approved_by) {
                $user = User::where('id', $item->approved_by)->first();
                $activities[] = insertLogArray('SPM telah disetujui oleh ' . Role::where('id', $item->role_id)->first()->name,
                    $item->date,
                    $user
                );
                continue;
            }

            if (!$item->properties) {
                continue;
            }

            $properties = $item->properties->toArray();

            if (!array_key_exists('attributes', $properties)) {
                continue;
            }

            $user = $item->causer_type::find($item->causer_id);

            if (array_key_exists('status', $properties['attributes'])) {
                if ($properties['attributes']['status'] == ProposalStatus::DONE) {
                    $activities[] = insertLogArray(
                        'Data SPM done',
                        $item->date,
                        $user
                    );
                    continue;
                } elseif ($properties['attributes']['status'] == ProposalStatus::FEEDBACK) {
                    $activities[] = insertLogArray(
                        'Data SPM perlu adanya revisi',
                        $item->date,
                        $user
                    );
                }

                $activities[] = insertLogArray(
                    'Data SPM berubah status menjadi ' . ucwords(strtolower($properties['attributes']['status'])),
                    $item->date,
                    $user
                );
            }

            if (array_key_exists('old', $properties) && isset($properties['old']['status']) && in_array($properties['old']['status'], [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK])) {
                $activities[] = insertLogArray(
                    $item->description,
                    $item->date,
                    $user
                );
            } elseif (!str_contains($item->description, 'Perbaharui')) {
                $activities[] = insertLogArray(
                    $item->description,
                    $item->date,
                    $user
                );
            }
        }

        return collect($activities)->take(10)->toArray();
    }

    /**
     * Get selected SPM attachment history
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getSpmAttachmentsHistory(int $id): array
    {
        $data = [];
        $spm = $this->spmCrudApplication->find($id);

        $spmAttachments = $spm->attachments()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        foreach ($spmAttachments as $item) {

            $user = User::with('role')->where('id', $item->created_by)->first();

            $data[] = [
                'attachment' => attachmentResource($item->upload_file),
                'causer_name' => $user->name,
                'causer_role' => $user->role->name,
                'created_at' => $item->created_at->format('d F Y')
            ];
        }

        return $data;
    }
}
