<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Applications\BastCrudApplication;

class BastLogService
{

    public function __construct(
        private readonly BastCrudApplication $bastCrudApplication,
    ) {
    }

    /**
     * Get selected bast logs
     * fungsi ini hanya akan mengambil 10 log terbaru
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getBastLogs(int $id): array
    {
        $activities = [];
        $bast = $this->bastCrudApplication->find($id);

        $bastActivity = $bast->activities()
            ->select('description', 'causer_id', 'causer_type', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();

        foreach ($bastActivity as $item) {
            $properties = $item->properties->toArray();

            if (!array_key_exists('attributes', $properties)) {
                continue;
            }

            $user = $item->causer_type::find($item->causer_id);

            if (array_key_exists('status', $properties['attributes'])) {
                if ($properties['attributes']['status'] == ProposalStatus::DONE) {
                    $activities[] = insertLogArray(
                        'Data BAST Done',
                        $item->created_at,
                        $user
                    );
                    continue;
                } elseif ($properties['attributes']['status'] == ProposalStatus::FEEDBACK) {
                    $activities[] = insertLogArray(
                        'Data BAST perlu adanya Revisi',
                        $item->created_at,
                        $user
                    );
                    continue;
                } elseif ($properties['attributes']['status'] == ProposalStatus::UPLOAD_FINAL) {
                    $activities[] = insertLogArray(
                        'Data BAST berubah status menjadi Upload Final',
                        $item->created_at,
                        $user
                    );
                    $activities[] = insertLogArray(
                        'Data BAST di Approve',
                        $item->created_at,
                        $user
                    );
                    continue;
                }

                $activities[] = insertLogArray(
                    'Data BAST berubah status menjadi ' . ucwords(strtolower($properties['attributes']['status'])),
                    $item->created_at,
                    $user
                );
            }

            if (array_key_exists('status', $properties['attributes']) && $properties['attributes']['status'] !== ProposalStatus::DONE) {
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
     * Get selected Bast attachment history
     *
     * @param int $id
     * @return array
     * @throws \Throwable
     */
    public function getBastAttachmentsHistory(int $id): array
    {
        $data = [];
        $bast = $this->bastCrudApplication->find($id);

        $bastAttachments = $bast->attachments()
            ->select('upload_file', 'created_by', 'created_at')
            ->get();

        foreach ($bastAttachments as $item) {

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
