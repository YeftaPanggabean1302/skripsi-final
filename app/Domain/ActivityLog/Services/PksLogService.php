<?php

namespace App\Domain\ActivityLog\Services;

use App\Domain\IAM\Models\User;
use App\Domain\Transaction\Applications\PksCrudApplication;
use App\Domain\Transaction\Enums\PksStatusEnum;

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
        $pks = $this->pksCrudApplication->find($id);

        $pksActivity = $pks->activities()
            ->select('description', 'causer_id', 'causer_type', 'created_at', 'properties')
            ->latest()
            ->take(10)
            ->get();

        foreach ($pksActivity as $item) {
            $properties = $item->properties->toArray();

            $user = $item->causer_type::find($item->causer_id);

            if (array_key_exists('status', $properties['attributes'])) {
                if ($properties['attributes']['status'] == PksStatusEnum::PKS_FEEDBACK) {
                    $activities[] = insertLogArray(
                        'Data Pks perlu adanya revisi',
                        $item->created_at,
                        $user
                    );
                    continue;
                } elseif ($properties['attributes']['status'] == PksStatusEnum::PKS_APPROVAL) {
                    $activities[] = insertLogArray(
                        'Data Pks di approve',
                        $item->created_at,
                        $user
                    );
                    continue;
                }

                $activities[] = insertLogArray(
                    'Data Pks berubah status menjadi ' . ucwords(strtolower($properties['attributes']['status'])),
                    $item->created_at,
                    $user
                );
            }

            $activities[] = insertLogArray(
                $item->description,
                $item->created_at,
                $user
            );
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

        $mergedData = collect($pksAttachmentSheets)->merge($pksAttachmentFinal)->sortByDesc('created_at');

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
