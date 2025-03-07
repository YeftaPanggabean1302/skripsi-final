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
        // dd($notification->modul);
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
        $covenantDetails = CovenantDetail::whereNull('tanggal_pemenuhan')->get();
        foreach ($covenantDetails as $covenantDetail):
            $covenantDetail->setReminderJatuhTempo($notification);
        endforeach;
    }

    /**
     * Get recent reminders created by the traits
     *
     * @return Collection
     */
    private function getRecentReminders()
    {
        // Get reminders created in last 5 minutes
        $cutoffTime = Carbon::now()->subMinutes(5);
        return ReminderModel::where('created_at', '>=', $cutoffTime)->get();
    }

    /**
     * Check if the module from reminder matches the notification module
     *
     * @param string $reminderModule
     * @param string $notificationModule
     * @return bool
     */
    private function isModuleMatch($reminderModule, $notificationModule)
    {
        // Clean up module names for comparison
        $reminderModuleName = str_replace('_pumk', '', $reminderModule);
        $notificationModuleName = str_replace(['_pumk', '_penyaluran'], ['', ''], $notificationModule);

        return $reminderModuleName === $notificationModuleName;
    }

    /**
     * Send a module-specific notification
     *
     * @param object $notification
     * @param string $message
     * @param object|null $reminder
     * @return void
     */
    private function sendModuleNotification(Notification $notification, $message, $reminder = null)
    {
        // Create a notification object with the message
        $notificationToSend = clone $notification;
        $notificationToSend->message = $message;

        // Determine recipient if not explicitly set
        if (empty($notificationToSend->to) && $reminder) {
            // Try to get user email from the module data
            $notificationToSend->to = $this->getUserEmailFromModule($reminder);
        }

        // Send the notification
        $this->sendNotification($notificationToSend);
    }

    /**
     * Get user email from module data
     *
     * @param object $reminder
     * @return string|null
     */
    private function getUserEmailFromModule($reminder)
    {
        // Extract module name and ID from reminder
        $module = $reminder->module;
        $id = $reminder->ids_primary_module;

        // Query the appropriate table to get the user email
        try {
            $createdBy = DB::table($module)
                ->where('id', $id)
                ->value('created_by');

            if ($createdBy) {
                return DB::table('users')
                    ->where('id', $createdBy)
                    ->value('email');
            }
        } catch (\Exception $e) {
            Log::error("Failed to get user email for {$module} ID {$id}: " . $e->getMessage());
        }

        return null;
    }

    /**
     * Get covenant data for notifications
     *
     * @param object $notification
     * @return array
     */
    private function getCovenantData(Notification $notification)
    {
        // This is a placeholder for getting covenant data
        // Customize this query based on your actual database structure
        try {
            $referenceDate = $this->getReferenceDate($notification);
            if (!$referenceDate) {
                return [];
            }

            // Example query - adjust to your schema
            return DB::table('covenants')
                ->where('is_active', 1)
                ->when($notification->schedule === 'd+', function($query) use ($referenceDate, $notification) {
                    $due = json_decode($notification->due, true) ?? [];
                    $dates = collect($due)->map(function($days) use ($referenceDate) {
                        return $referenceDate->copy()->addDays($days)->format('Y-m-d');
                    });
                    return $query->whereIn(DB::raw('DATE(due_date)'), $dates);
                })
                ->when($notification->schedule === 'd-', function($query) use ($referenceDate, $notification) {
                    $due = json_decode($notification->due, true) ?? [];
                    $dates = collect($due)->map(function($days) use ($referenceDate) {
                        return $referenceDate->copy()->subDays($days)->format('Y-m-d');
                    });
                    return $query->whereIn(DB::raw('DATE(due_date)'), $dates);
                })
                ->get();
        } catch (\Exception $e) {
            Log::error("Failed to get covenant data: " . $e->getMessage());
            return [];
        }
    }

    /**
     * Format covenant message using covenant data
     *
     * @param object $notification
     * @param object $covenant
     * @return string
     */
    private function formatCovenantMessage(Notification $notification, $covenant)
    {
        // Use notification message as template or fallback to default
        $message = $notification->message ?? 'Covenant reminder: {covenant_name} is due soon';

        // Replace placeholders with actual covenant data
        $replacements = [
            '{covenant_name}' => $covenant->name ?? 'Unknown',
            '{due_date}' => isset($covenant->due_date) ? date('Y-m-d', strtotime($covenant->due_date)) : 'Unknown',
            '{status}' => $covenant->status ?? 'Unknown',
            // Add more replacements as needed
        ];

        return str_replace(array_keys($replacements), array_values($replacements), $message);
    }

    /**
     * Determine if notification should be sent based on triggers
     *
     * @param object $notification
     * @return bool
     */
    private function shouldSendNotification(Notification $notification)
    {
        // For draft and selesai triggers, always return true
        if (in_array($notification->trigger, ['draft', 'selesai'])) {
            return true;
        }

        if (empty($notification->due)) {
            return false;
        }

        $due = json_decode($notification->due, true);
        if (empty($due) || !is_array($due)) {
            return false;
        }

        $today = Carbon::now();

        switch ($notification->schedule) {
            case 'd+':
            case 'd-':
                // For d+ and d-, we need a reference date
                // $referenceDate = $this->getReferenceDate($notification);
                // if (!$referenceDate) {
                //     return false;
                // }

                // $daysDifference = $today->diffInDays($referenceDate, false);

                // if ($notification->schedule === 'd+') {
                //     return in_array($daysDifference, $due);
                // } else { // d-
                //     return in_array(-$daysDifference, $due);
                // }
                return true;

            case 'weekly':
                $dayNames = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
                $todayName = strtolower($dayNames[$today->dayOfWeek]);
                return in_array($todayName, array_map('strtolower', $due));

            case 'monthly':
                return in_array($today->day, $due);

            default:
                return false;
        }
    }

    /**
     * Get reference date for d+ and d- triggers
     *
     * @param object $notification
     * @return Carbon|null
     */
    private function getReferenceDate(Notification $notification)
    {
        // For covenant module, use due_date from covenants table
        if ($notification->modul === 'covenant') {
            // This is a placeholder - adjust to your schema
            $covenant = DB::table('covenants_pumk')
                ->where('is_active', 1)
                ->first();

            return $covenant ? Carbon::parse($covenant->due_date) : null;
        }

        // For other modules, use a reference date based on module or default to creation date
        switch ($notification->modul) {
            case 'assessment':
            case 'memo_penyaluran':
            case 'pks':
            case 'verifikasi':
            case 'fpkk':
            case 'spm_pum':
                // Try to find a relevant date for the module
                // Example: Latest assessment date
                $latestRecord = DB::table(str_replace('_penyaluran', '_penyalur', $notification->modul) . '_pumk')
                    ->latest('updated_at')
                    ->first();
                return $latestRecord ? Carbon::parse($latestRecord->updated_at) : null;

            default:
                // Default to notification creation date
                return Carbon::parse($notification->created_at);
        }
    }

    /**
     * Send notification based on media type
     *
     * @param object $notification
     * @param string|null $overrideMessage
     * @return void
     */
    private function sendNotification($notification, $overrideMessage = null)
    {
        $message = $overrideMessage ?? $notification->message;

        switch ($notification->media) {
            case 'system':
                $this->sendSystemNotification($notification, $message);
                break;

            case 'email':
                $this->sendEmailNotification($notification, $message);
                break;

            case 'both':
                $this->sendSystemNotification($notification, $message);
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
                'covenant' => 'covenants'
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
            Log::warning("No recipient for email notification ID: {$notification->id}");
            return;
        }

        // Send email using Laravel's Mail facade
        try {
            Log::info("Sending email notification to {$notification->to}: {$notification->subject}");

            Mail::send('emails.notification', [
                'subject' => $notification->subject,
                'message' => $message,
                'modul' => $notification->modul
            ], function ($mail) use ($notification) {
                $mail->to($notification->to)
                    ->subject($notification->subject ?? 'System Notification');

                if (!empty($notification->cc)) {
                    $mail->cc(explode(',', $notification->cc));
                }

                if (!empty($notification->bcc)) {
                    $mail->bcc(explode(',', $notification->bcc));
                }
            });
        } catch (\Exception $e) {
            Log::error("Failed to send email notification: " . $e->getMessage());
        }
    }
}
