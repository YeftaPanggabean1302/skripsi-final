<?php

namespace App\Services\TJSL;

use App\Domain\IAM\Models\User;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class CovenantNotificationService
{
    /**
     * @param \App\Domain\TJSL\MasterData\Models\Covenant $covenant
     * @param mixed $detail (covenant detail model)
     * @param string $action 'approved' | 'rejected'
     * @param string|null $notes
     */
    public function sendReminderStatusEmail($covenant, $detail, string $action, ?string $notes = null)
    {
        try {
            $detail->loadMissing('status');
            $covenantName = $covenant->nama_covenant ?? $covenant->nama_covenant_lainnya ?? '-';
            $reminderName = $detail->nama_dokumen ?? '-';
            $statusName   = optional($detail->status)->status ?? '-';
            $nomor_proposal = optional($covenant->proposal)->no_proposal ?? '-';
            $reasons = $detail->alasan ?? null;

            $recipient = User::find($covenant->created_by);
            if (!$recipient || empty($recipient->email)) {
                return false;
            }

            $data = [
                'recipientName' => $recipient->name ?? 'User',
                'covenantName' => $covenantName,
                'reminderName' => $reminderName,
                'newStatus' => $statusName == "Ditolak" ? "Ditolak" : ($statusName == "Terpenuhi" ? "Disetujui" : $statusName),
                'actionByName' => auth()->user()->name ?? '-',
                'notes' => $notes,
                'action' => $action,
                'nomor_proposal' => $nomor_proposal,
                'reasons' => $statusName == "Ditolak" ? $reasons : null,
            ];

            $subjectAction = $action === 'approved' ? 'Disetujui' : 'Ditolak';
            $subject = "Status Dokumen Covenant ($reminderName) $subjectAction";

            Mail::send('emails.covenant_reminder_status', $data, function ($m) use ($recipient, $subject) {
                $m->to($recipient->email, $recipient->name ?? null)
                    ->subject($subject);
            });

            return true;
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
}
