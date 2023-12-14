<?php

namespace App\Domain\ActivityLog\Services;

use Carbon\Carbon;
use App\Domain\IAM\Models\Role;
use App\Domain\IAM\Models\User;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\Common\Enums\PhaseStatus;
use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Enums\PksStatusEnum;
use App\Domain\Transaction\Enums\LegalReviewStatus;
use App\Domain\Transaction\Applications\PksCrudApplication;

class PksLogService
{
    public function __construct(
        private readonly PksCrudApplication $pksCrudApplication,
    ) {
    }

    /**
     * Get selected pks logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getPksLogs(int $id): array
    {
        $activities = [];
        $excludedPhaseIds = Role::where('name', RoleList::TJSL_FUNCTION_HEAD)
            ->orWhere('name', RoleList::DSP_DIRECTOR)
            ->pluck('id')
            ->toArray();

        $pks = $this->pksCrudApplication->find($id);

        $pksActivity = $pks->activities()
            ->select('description', 'causer_id', 'causer_type', 'created_at as date', 'properties')
            ->latest()
            ->take(20)
            ->get()
            ->toArray();

        $pksPhases = $pks->phases()
            ->select('role_id', 'approved_by', 'updated_at as date')
            ->where('status', PhaseStatus::APPROVED)
            ->whereNotIn('role_id', $excludedPhaseIds)
            ->get()
            ->toArray();

        $legalReviewData = LegalReview::where('pks_id', $id)
            ->select('legal_review_number', 'status', 'updated_at as date', 'updated_by')
            ->latest()
            ->first();

        $tjslStaffId = Role::where('name', RoleList::TJSL_STAFF)->first()->id;
        $tjslStaffCount = 0;
        foreach ($pksPhases as $key => $value) {
            if ($value['role_id'] == $tjslStaffId) {
                $tjslStaffCount += 1;
                if ($tjslStaffCount > 1) {
                    unset($pksPhases[$key]);
                    break;
                }
            }
        }

        $mergedData = collect($pksActivity)
            ->merge($pksPhases)
            ->merge($legalReviewData ? [$legalReviewData->toArray()] : [])
            ->sortByDesc('date')
            ->toArray();

        foreach ($mergedData as $item) {
            $item['date'] = Carbon::parse($item['date']);

            if (isset($item['legal_review_number']) && $item['status'] == LegalReviewStatus::PROCESS_UPDATE_PKS) {
                $activities[] = insertLogArray(
                    'Data Pks berubah status menjadi ' . ucwords(strtolower(LegalReviewStatus::PROCESS_UPDATE_PKS)),
                    $item['date'],
                    User::where('id', (int)$item['updated_by'])->first(),
                );
                continue;
            }

            if (isset($item['approved_by'])) {
                $user = User::find((int)$item['approved_by']);
                $activities[] = insertLogArray(
                    'Data Pks disetujui oleh ' . Role::where('id', (int)$item['role_id'])->first()->name,
                    $item['date'],
                    $user,
                );
                continue;
            }

            if (!array_key_exists('causer_type', $item)) {
                continue;
            }

            $user = $item['causer_type']::find((int)$item['causer_id']);

            $properties = $item['properties'];

            if (!array_key_exists('attributes', $properties)) {
                continue;
            }

            if ($properties != null && array_key_exists('status', $properties['attributes'])) {
                switch ($properties['attributes']['status']) {
                    case PksStatusEnum::PKS_FEEDBACK:
                        $activities[] = insertLogArray(
                            'Data Pks perlu adanya revisi',
                            $item['date'],
                            $user
                        );
                        break;
                    case PksStatusEnum::PKS_APPROVED:
                        $activities[] = insertLogArray(
                            'Data Pks Disetujui',
                            $item['date'],
                            $user
                        );
                        break;
                    case PksStatusEnum::PKS_UPLOAD_VERBAL:
                        $activities[] = insertLogArray(
                            'Data Pks berubah status menjadi ' . ucwords(strtolower($properties['attributes']['status'])),
                            $item['date'],
                            $user
                        );
                        $activities[] = insertLogArray(
                            'Data Pks disetujui oleh ' . RoleList::TJSL_FUNCTION_HEAD,
                            $item['date'],
                            $user
                        );
                        break;
                    case PksStatusEnum::PKS_UPLOAD_FINAL:
                        $activities[] = insertLogArray(
                            'Data Pks berubah status menjadi ' . ucwords(strtolower($properties['attributes']['status'])),
                            $item['date'],
                            $user
                        );
                        $activities[] = insertLogArray(
                            'Data Pks disetujui oleh ' . RoleList::DSP_DIRECTOR,
                            $item['date'],
                            $user
                        );
                        break;
                }

                if (!in_array($properties['attributes']['status'], [PksStatusEnum::PKS_UPLOAD_VERBAL, PksStatusEnum::PKS_UPLOAD_FINAL])) {
                    $activities[] = insertLogArray(
                        'Data Pks berubah status menjadi ' . ucwords(strtolower($properties['attributes']['status'])),
                        $item['date'],
                        $user
                    );
                }
            }

            if (isset($properties['old']['status']) && in_array($properties['old']['status'], [PksStatusEnum::DRAFT, PksStatusEnum::PKS_FEEDBACK])) {
                $activities[] = insertLogArray(
                    $item['description'],
                    $item['date'],
                    $user
                );
            } elseif (!str_contains($item['description'], 'Perbaharui')) {
                $activities[] = insertLogArray(
                    $item['description'],
                    $item['date'],
                    $user
                );
            }
        }

        return collect($activities)->take(10)->toArray();
    }

    /**
     * Get selected Pks attachment history
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getPksAttachmentsHistory(int $id): array
    {
        $data = [];
        $pks = $this->pksCrudApplication->find($id);

        $pksAttachmentSheets = $pks->attachmentSheets()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        $pksAttachmentFinal = $pks->attachmentFinals()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        $pksAttachmentVerbal = $pks->attachmentVerbals()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        $mergedData = collect($pksAttachmentSheets)
            ->merge($pksAttachmentFinal)
            ->merge($pksAttachmentVerbal)
            ->sortByDesc('created_at');

        foreach ($mergedData as $item) {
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
