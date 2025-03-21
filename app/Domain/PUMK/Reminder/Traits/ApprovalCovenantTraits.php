<?php

namespace App\Domain\PUMK\Reminder\Traits;

use App\Domain\PUMK\Reminder\ReminderModel;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Domain\PUMK\MasterData\Models\CovenantDetail;
use App\Domain\PUMK\Notification\Models\Notification;
use App\Mail\ReminderApprovalMail;
use Illuminate\Support\Facades\Mail;

trait ApprovalCovenantTraits
{
    public function setReminderApprovalCovenant($covenantDetailId, string $status, string $message, $toRole = null){
        try{
            DB::beginTransaction();

            // Determine the email trigger based on status
            if (strtolower($status) === 'upload_reminder') {
                $emailTrigger = 'upload_reminder';
            } else {
                $emailTrigger = strtolower($status) === 'disetujui' ? 'disetujui' : 'ditolak';
            }

            // Get notification rule for covenant module with current trigger
            $notificationRule = Notification::getNotificationRule('covenant', $emailTrigger, 'system');

            $contentMessage = $message;
            if($notificationRule){
                $contentMessage = $notificationRule->message;
            }
            ReminderModel::create(
                ["ids_primary_module" => $covenantDetailId, "module" => "covenant", "messages" => $contentMessage, "to_role" => $toRole]
            );

            DB::commit();
        } catch (\Throwable $th) {

            DB::rollBack();

            Log::error('Error create new covenant approval reminder data : ' . $th->getMessage());
        }
    }

    /**
     * Send email notification for covenant reminder approval
     *
     * @param CovenantDetail $covenantDetail
     * @param string $status
     * @param string $approverName
     * @param string|null $remarks
     * @return bool
     */
    public function sendReminderApprovalNotification(CovenantDetail $covenantDetail, string $status, string $approverName, ?string $remarks = null)
    {
        try {
            // Determine the email trigger based on status
            if (strtolower($status) === 'upload_reminder') {
                $emailTrigger = 'upload_reminder';
            } else {
                $emailTrigger = strtolower($status) === 'disetujui' ? 'disetujui' : 'ditolak';
            }

            // Get notification rule for covenant module with current trigger
            $notificationRule = Notification::getNotificationRule('covenant', $emailTrigger, 'email');

            // Prepare email data
            $emailData = [
                'reminder_name' => $covenantDetail->nama_dokumen,
                'status' => $status,
                'approver' => $approverName,
                'approval_date' => now()->format('d-m-Y H:i'),
                'remarks' => $remarks,
                'html_content' => $notificationRule->message ?? null
            ];

            // Add custom subject from notification rule
            $emailData['custom_subject'] = $notificationRule->subject ?? $covenantDetail->nama_dokumen;

            // Determine recipients based on status
            $toRecipients = array_filter(array_map('trim', explode(';', $notificationRule?->to)));
            if (strtolower($status) === 'upload_reminder') {
                // For upload_reminder, send to leaders who need to approve
                if (empty($toRecipients)) {
                    $toRecipients = [$this->getLeaderRecipients($covenantDetail)];
                    if (empty($toRecipients)) {
                        Log::channel("email_log")->warning('No leader recipients found for upload reminder');
                        return false;
                    }
                }
            } else {
                // For approval status (disetujui/ditolak), use notification rule recipients
                if (empty($toRecipients)) {
                    $toRecipients = [$covenantDetail->created_by_user->email];
                }
            }

            // Parse CC recipients if available (with semicolon separator)
            $ccRecipients = [];
            if (!empty($notificationRule->cc)) {
                $ccRecipients = array_filter(array_map('trim', explode(';', $notificationRule->cc)));
            }

            // Parse BCC recipients if available (with semicolon separator)
            $bccRecipients = [];
            if (!empty($notificationRule->bcc)) {
                $bccRecipients = array_filter(array_map('trim', explode(';', $notificationRule->bcc)));
            }

            // Send individual emails to each primary recipient
            foreach ($toRecipients as $recipient) {
                try {
                    Mail::to($recipient)
                        ->cc($ccRecipients)
                        ->bcc($bccRecipients)
                        ->send(new ReminderApprovalMail($emailData));

                    Log::channel("email_log")->info('Reminder approval email sent to: ' . $recipient);
                } catch (\Exception $innerException) {
                    // Log error but continue with other recipients
                    Log::channel("email_log")->error('Error sending reminder email to ' . $recipient . ': ' . $innerException->getMessage());
                }
            }

            return true;
        } catch (\Exception $e) {
            // Log email error but don't interrupt the flow
            Log::channel("email_log")->error('Failed to send reminder approval email: ' . $e->getMessage());
            return false;
        }
    }

    /**
     * Get leader email recipients who need to approve the covenant
     *
     * @param CovenantDetail $covenantDetail
     * @return array
     */
    private function getLeaderRecipients(CovenantDetail $covenantDetail)
    {
        // Implement logic to fetch leaders who should receive the upload reminder
        // This could be based on roles, department, or approval workflow
        try {
            // Example implementation - replace with actual logic to get approvers
            $approver = DB::table('users')
                ->where('role_id', 7)
                ->first();

                return $approver->email;
        } catch (\Exception $e) {
            Log::error('Error fetching leader recipients: ' . $e->getMessage());
            return [];
        }
    }
}
