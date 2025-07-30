<?php

namespace App\Services;

use App\Mail\PicChangedNotification;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class NotificationService
{
    /**
     * Send PIC changed notification email.
     *
     * @param string $toEmail
     * @param string $proposalNo
     * @param string $namaLembaga
     * @return void
     */
    public function sendPicChangedNotification($toEmails, $proposalNo, $namaLembaga, $stakeholder, $fromPic = null, $toPic = null, $namaPenerima = null, $step = null)
    {
        try {
            Mail::to($toEmails)->send(new PicChangedNotification($proposalNo, $namaLembaga, $stakeholder, $fromPic, $toPic, $namaPenerima, $step));
            Log::info('PIC Changed Notification email sent successfully.', [
                'to' => $toEmails,
                'proposalNo' => $proposalNo,
                'namaLembaga' => $namaLembaga,
                'stakeholder' => $stakeholder,
                'step' => $step,
                'fromPic' => $fromPic,
                'toPic' => $toPic,
                'namaPenerima' => $namaPenerima,
            ]);
        } catch (\Exception $e) {
            Log::error('Failed to send PIC Changed Notification email.', [
                'to' => $toEmails,
                'proposalNo' => $proposalNo,
                'namaLembaga' => $namaLembaga,
                'stakeholder' => $stakeholder,
                'step' => $step,
                'fromPic' => $fromPic,
                'toPic' => $toPic,
                'namaPenerima' => $namaPenerima,
                'error' => $e->getMessage(),
            ]);
        }
    }
}
