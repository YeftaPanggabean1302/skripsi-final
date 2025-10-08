<?php

namespace App\Services\TJSL;

use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use App\Domain\IAM\Models\User;
use App\Domain\TJSL\Notification\ReminderTJSl;

class ProposalApprovalNotificationService
{
    public function sendApprovalEmail($proposal, $approver)
    {
        try {
            // Get PIC name by users_pic_id
            $picUser = User::find($proposal->users_pic_id);
            $picName = $picUser ? $picUser->name : '-';
            $teamLeaderName = $approver ? $approver->name : '-';

            $emailData = [
                'proposalNo' => $proposal->no_proposal ?? '',
                'picName' => $picName,
                'teamLeaderName' => $teamLeaderName
            ];

            $toEmail = $picUser->email ?? null;

            if ($toEmail) {
                Mail::send('emails.proposal_approved_simple', $emailData, function ($message) use ($toEmail) {
                    $message->to($toEmail)
                        ->subject('Status Proposal Disetujui');
                });
            }
        } catch (\Exception $e) {
            Log::error('Error sending approval email: ' . $e->getMessage());
        }
    }

    public function sendSystemNotification($proposal, $recipients, $message)
    {
        $dataSystemNotification = [
            'requestable_type' => $proposal::class,
            'requestable_id' => $proposal->id,
            'message' => $message,
            'to_user' => json_encode($recipients),
        ];

        ReminderTJSl::create($dataSystemNotification);
    }
}
