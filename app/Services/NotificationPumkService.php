<?php

namespace App\Services;

use App\Domain\PUMK\MasterData\Models\CovenantDetail;
use App\Domain\PUMK\Notification\Models\Notification;
use App\Domain\PUMK\Reminder\Traits\CheckPermission;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use App\Domain\PUMK\Reminder\ReminderModel;
use Illuminate\Support\Collection;
use PHPUnit\Framework\Error\Notice;

class NotificationPumkService
{
    use CheckPermission;

    /**
     * Process all active notifications
     *
     * @return int Number of processed notifications
     */
    public function processNotifications()
    {
        // Get all active notifications
        $activeNotifications = Notification::where('is_active', 1)
            ->get();

        $processed = 0;

        // Process each notification
        foreach ($activeNotifications as $notification) {
            if ($this->shouldSendNotification($notification)) {
                // Handle notifications based on module type
                $this->processModuleNotification($notification);
                $processed++;
            }
        }

        return $processed;
    }

    /**
     * Process a notification based on its module type
     *
     * @param object $notification
     * @return void
     */
    private function processModuleNotification(Notification $notification)
    {
        switch ($notification->modul) {
            case 'assessment':
            case 'memo_penyaluran':
            case 'pks':
            case 'verifikasi':
            case 'fpkk':
            case 'spm_pum':
                $this->processPUMKDocumentNotification($notification);
                break;
            case 'covenant':
                $this->processCovenantNotification($notification);
                break;
            default:
                // For any custom module notifications, just send the message as-is
                $this->sendNotification($notification);
                break;
        }
    }

    /**
     * Process PUMK document-related notifications (assessment through spm_pum)
     *
     * @param object $notification
     * @return void
     */
    private function processPUMKDocumentNotification(Notification $notification)
    {
        // Check notification schedule trigger type
        if ($notification->trigger === 'draft') {
            // Process draft document reminders
            $this->processDocumentDraftReminders($notification);
        } elseif ($notification->trigger === 'selesai') {
            // Process stuck assessment reminders
            $this->processStuckAssessmentReminders($notification);
        } else {
            // For other schedule types (d+, d-, weekly, monthly)
            $this->sendNotification($notification);
        }
    }

    /**
     * Process "draft" document reminders
     *
     * @param object $notification
     * @return void
     */
    private function processDocumentDraftReminders(Notification $notification)
    {
        // Use the existing trait method to get draft documents
        $this->sendReminderDraftDokumenPenyalur($notification);
    }

    /**
     * Process "selesai" stuck assessment reminders
     *
     * @param object $notification
     * @return void
     */
    private function processStuckAssessmentReminders(Notification $notification)
    {
        // Use the existing trait method to get stuck assessments
        $this->sendReminderStuckAssessment($notification);
    }

    /**
     * Process covenant notifications
     *
     * @param object $notification
     * @return void
     */
    private function processCovenantNotification(Notification $notification)
    {
        if($notification->trigger === 'general'){
            $this->sendNotification($notification);
        } else {
            $covenantDetails = CovenantDetail::whereNull('tanggal_pemenuhan')->get();
            foreach ($covenantDetails as $covenantDetail):

                $covenantDetail->setReminderJatuhTempo($notification);
            endforeach;
        }
    }

    /**
     * Determine if notification should be sent based on triggers
     *
     * @param object $notification
     * @return bool
     */
    private function shouldSendNotification(Notification $notification)
    {
        if($notification->is_active != 1){
            return false;
        }

        // For draft and selesai triggers, always return true
        if (in_array($notification->trigger, ['draft', 'selesai'])) {
            return true;
        }


        $today = Carbon::now();


        switch ($notification->schedule) {
            case 'd+':
            case 'd-':
                return true;

            case 'weekly':
                $due = json_decode($notification->due, true);
                if (empty($due) || !is_array($due)) {
                    return false;
                }
                $dayNames = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
                $todayName = strtolower($dayNames[$today->dayOfWeek]);
                return in_array($todayName, array_map('strtolower', $due));

            case 'monthly':
                $due = json_decode($notification->due, true);
                if (empty($due) || !is_array($due)) {
                    return false;
                }
                return in_array($today->day, $due);

            default:
                return true;
        }
    }

    /**
     * Send notification based on media type
     *
     * @param object $notification
     * @param string|null $overrideMessage
     * @return void
     */
    private function sendNotification(Notification $notification, $overrideMessage = null)
    {
        $message = $overrideMessage ?? $notification->message;

        switch ($notification->media) {
            case 'system':
                $this->sendSystemNotification($notification, $message);
                break;

            case 'email':
                $this->sendEmailNotification($notification, $message);
                break;

            default:
                Log::warning("Unknown notification media: {$notification->media}");
        }
    }

    /**
     * Send system notification
     *
     * @param object $notification
     * @param string $message
     * @return void
     */
    private function sendSystemNotification(Notification $notification, $message)
    {
        // Create a reminder record in the reminder_pumk table
        try {
            $moduleMapping = [
                'assessment' => 'assessment_pumk',
                'memo_penyaluran' => 'memo_penyalur_pumk',
                'pks' => 'perjanjian_kerjasama_pumk',
                'verifikasi' => 'verifikasi_pumk',
                'fpkk' => 'fpkk_pumk',
                'spm_pum' => 'spm_pum_pumk',
                'covenant' => 'covenant'
            ];

            // Determine module for reminder
            $reminderModule = $moduleMapping[$notification->modul] ?? $notification->modul;

            // Create reminder in the database
            ReminderModel::create([
                "ids_primary_module" => $notification->id, // Using notification ID as reference
                "module" => $reminderModule,
                "messages" => $message
            ]);

            Log::info("Sent system notification: {$notification->subject} - Module: {$reminderModule}");
        } catch (\Exception $e) {
            Log::error("Failed to create system notification: " . $e->getMessage());
        }
    }

    /**
     * Send email notification
     *
     * @param object $notification
     * @param string $message
     * @return void
     */
    private function sendEmailNotification(Notification $notification, $message)
    {
        if (empty($notification->to)) {
            Log::channel('email_log')->warning("No recipient for email notification ID: {$notification->id}");
            return;
        }

        // Send email using Laravel's Mail facade
        try {
            Log::channel('email_log')->info("Sending email notification to {$notification->to}: {$notification->subject}");

            $notification->sendEmail();
        } catch (\Exception $e) {
            Log::channel('email_log')->error("Failed to send email notification: " . $e->getMessage());
        }
    }
}
