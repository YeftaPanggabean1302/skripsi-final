<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Applications\FpkkCrudApplication;
use Carbon\Carbon;

class FpkkLogService
{

    public function __construct(
        private readonly FpkkCrudApplication $fpkkCrudApplication,
    ) {
    }

    /**
     * Get selected fpkk logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getFpkkLogs(int $id): array
    {
        $activities = [];
        $fpkk = $this->fpkkCrudApplication->find($id);

        $excludedRoleIds =
            Role::where('name', RoleList::TJSL_STAFF)
            ->orWhere('name', RoleList::DAA_STAFF)
            ->orWhere('name', RoleList::DAA_DIVISION_HEAD)
            ->pluck('id')
            ->toArray();

        $fpkkPhaseData = $fpkk->phases()
            ->whereNotIn('role_id', $excludedRoleIds)
            ->where('status', PhaseStatus::APPROVED)
            ->select('role_id', 'approved_by', 'updated_at as date')
            ->latest()
            ->get();

        $fpkkActivity = $fpkk->activities()
            ->select('description', 'causer_id', 'causer_type', 'created_at as date', 'properties')
            ->latest()
            ->take(10)
            ->get();

        $mergedData = collect($fpkkPhaseData)->merge($fpkkActivity)->sortByDesc('date');

        foreach ($mergedData as $item) {

            $item->date = Carbon::parse($item->date);

            if ($item->approved_by) {
                $user = User::where('id', $item->approved_by)->first();
                $activities[] = insertLogArray(
                    'Fpkk telah disetujui oleh ' . Role::where('id', (int)$item->role_id)->first()->name,
                    $item->date,
                    $user,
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

            $user = $item->causer_type::with('role')->find($item->causer_id);
            $isStatusPropertyExist = isset($item->properties['attributes']['status']);
            $isOldStatusPropertyExist = isset($item->properties['old']['status']);

            if ($isStatusPropertyExist) {
                if ($properties['attributes']['status'] == ProposalStatus::DONE) {
                    $activities[] = insertLogArray(
                        'Data FPKK done',
                        $item->date,
                        $user
                    );
                    continue;
                } elseif ($properties['attributes']['status'] == ProposalStatus::FEEDBACK) {
                    $activities[] = insertLogArray(
                        'Data FPKK perlu adanya revisi',
                        $item->date,
                        $user
                    );
                    continue;
                }

                $activities[] = insertLogArray(
                    'Data FPKK berubah status menjadi ' . ucwords(strtolower($properties['attributes']['status'])),
                    $item->date,
                    $user
                );
            }

            if (array_key_exists('headcount_status', $properties['attributes']) || array_key_exists('headcount_status', $properties['old'])) {
                if (array_key_exists('old', $properties) && $properties['old']['headcount_status'] == null) {
                    $activities[] = insertLogArray(
                        'Data Headcount FPKK ditambahkan',
                        $item->date,
                        $user
                    );
                    continue;
                } elseif ($properties['attributes']['headcount_status'] == ProposalStatus::DONE) {
                    $activities[] = insertLogArray(
                        'Data Headcount FPKK disetujui',
                        $item->date,
                        $user
                    );
                    continue;
                } elseif ($properties['attributes']['headcount_status'] == ProposalStatus::FEEDBACK) {
                    $activities[] = insertLogArray(
                        'Data Headcount FPKK perlu adanya revisi',
                        $item->date,
                        $user
                    );
                    continue;
                }
            }

            if ($isOldStatusPropertyExist && in_array($properties['old']['status'], [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK])) {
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
     * Get selected FPKK attachment history
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getFpkkAttachmentsHistory(int $id): array
    {
        $data = [];
        $fpkk = $this->fpkkCrudApplication->find($id);

        $fpkkAttachments = $fpkk->attachments()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        foreach ($fpkkAttachments as $item) {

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
