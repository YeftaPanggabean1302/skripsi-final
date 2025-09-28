<?php

namespace App\Services\TJSL;

use App\Domain\IAM\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Collection;

class CovenantDocumentApprovalNotificationService
{
    /**
     * Send approval notification emails to TL TJSL users.
     *
     * @param  \App\Domain\TJSL\MasterData\Models\Covenant $covenant
     * @param  mixed $detail  (Covenant detail model instance)
     * @param  \App\Models\User $uploader
     */
    public function send($covenant, $detail, $uploader)
    {
        try {
            $recipients = $this->recipients();
            if ($recipients->isEmpty()) {
                return;
            }

            $proposal = $covenant->proposal;
            $proposalNumber = optional($proposal)->no_proposal ?? '-';

            $creator = User::find($covenant->created_by);
            $creatorName = $creator->name ?? ($uploader->name ?? 'User');

            foreach ($recipients as $user) {
                $data = [
                    'header' => 'Persetujuan Dokumen Covenant',
                    'proposalNumber' => $proposalNumber,
                    'namaDokumen' => $detail->nama_dokumen ?? '-',
                    'uploadedBy' => $uploader->name ?? '-',
                    'creatorName' => $creatorName,
                    'recipientName' => $user->name ?? 'User',
                ];

                Mail::send('emails.covenant_document_waiting_approval', $data, function ($message) use ($user, $detail) {
                    $subjectDoc = $detail->nama_dokumen ?? 'Dokumen';
                    $message->to($user->email)->subject("Menunggu Persetujuan - {$subjectDoc}");
                });
            }
        } catch (\Throwable $e) {
            // Custom error log file creation
            $logDir = storage_path('logs/email-errors');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error-sendemail.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . $e->getMessage() . PHP_EOL,
                FILE_APPEND
            );
        }
    }

    /**
     * Fetch TL TJSL users. Adjust role/permission logic as needed.
     *
     * @return Collection
     */
    protected function recipients()
    {
        return User::query()
            ->where(function ($q) {
                $q->whereHas('role.permissions', function ($p) {
                    $p->where('key', 'tjsl-covenant-approve');
                });
            })
            ->whereNotNull('email')
            ->get()
            ->unique('email');
    }
}
