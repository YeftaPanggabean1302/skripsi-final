<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Applications\DistributionMemoCrudApplication;

class DistributionMemoLogService
{

    public function __construct(
        private readonly DistributionMemoCrudApplication $distributionMemoCrudApplication,
    ) {
    }

    /**
     * Get selected distribution memo logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getDistributionMemoLogs(int $id): array
    {
        $activities = [];
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);

        $distributionMemoActivity = $distributionMemo
            ->activities()
            ->select('description', 'causer_id', 'causer_type', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();

        foreach ($distributionMemoActivity as $item) {
            $properties = $item->properties->toArray();

            if (!array_key_exists('attributes', $properties)) {
                continue;
            }

            $user = $item->causer_type::find($item->causer_id);

            if (array_key_exists('status', $properties['attributes'])) {
                if ($properties['attributes']['status'] == ProposalStatus::DONE) {
                    $activities[] = insertLogArray(
                        'Data Memo Penyaluran done',
                        $item->created_at,
                        $user
                    );
                    continue;
                } elseif ($properties['attributes']['status'] == ProposalStatus::FEEDBACK) {
                    $activities[] = insertLogArray(
                        'Data Memo Penyaluran perlu adanya revisi',
                        $item->created_at,
                        $user
                    );
                    continue;
                }

                if (array_key_exists('old', $properties) && $properties['old']['status'] == ProposalStatus::APPROVAL) {
                    $activities[] = insertLogArray(
                        'Data Memo Penyaluran di approve',
                        $item->created_at,
                        $user
                    );
                    continue;
                }
                $activities[] = insertLogArray(
                    'Data Memo Penyaluran berubah status menjadi ' . ucwords(strtolower($properties['attributes']['status'])),
                    $item->created_at,
                    $user
                );
            }

            if (array_key_exists('status', $properties['attributes']) && in_array($properties['attributes']['status'], [ProposalStatus::DRAFT, ProposalStatus::FEEDBACK]) && str_contains($item->description, 'Perbaharui')) {
                $activities[] = insertLogArray(
                    $item->description,
                    $item->created_at,
                    $user
                );
            } elseif (!str_contains($item->description, 'Perbaharui')) {
                $activities[] = insertLogArray(
                    $item->description,
                    $item->created_at,
                    $user
                );
            }
        }

        return collect($activities)->take(10)->toArray();
    }

     /**
     * Get selected distribution memo attachment history
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getDistributionMemoAttachmentsHistory(int $id): array
    {
        $data = [];
        $distributionMemo = $this->distributionMemoCrudApplication->find($id);

        $distributionMemoAttachments = $distributionMemo->attachments()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        foreach ($distributionMemoAttachments as $item) {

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
