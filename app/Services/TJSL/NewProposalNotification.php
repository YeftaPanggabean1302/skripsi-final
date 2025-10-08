<?php

namespace App\Services\TJSL;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use App\Domain\IAM\Models\User;
use App\Domain\TJSL\Notification\ReminderTJSl;

class NewProposalNotification {

    public function sendNewProposalEmail($proposal) {
        try {
            // Get PIC name by users_pic_id
            $picUser = User::find($proposal->users_pic_id);
            $picName = $picUser ? $picUser->name : '-';

            $emailData = [
                'proposalNo' => $proposal->no_proposal ?? '',
                'picName' => $picName,
            ];

            $toEmail = $picUser->email ?? null;

            if ($toEmail) {
                Mail::send('emails.new_proposal', $emailData, function ($message) use ($toEmail) {
                    $message->to($toEmail)
                        ->subject('Status Proposal Baru');
                });
            }
        } catch (\Exception $e) {
            Log::error('Error sending new proposal email: ' . $e->getMessage());
        }
    }

    public function sendSystemNotification($proposal, $recipientsRole = [], $recipientsUser = [], $message) {


        $dataSystemNotification = [
            'requestable_type' => $proposal::class,
            'requestable_id' => $proposal->id,
            'message' => $message,
        ];

        if (!empty($recipientsRole)) {
            $dataSystemNotification['to_role'] = json_encode($recipientsRole);
        }

        if (!empty($recipientsUser)) {
            $dataSystemNotification['to_user'] = json_encode($recipientsUser);
        }

        ReminderTJSl::create($dataSystemNotification);
    }

}
