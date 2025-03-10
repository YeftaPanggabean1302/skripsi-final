<?php

namespace App\Domain\PUMK\Notification\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class Notification extends Model
{
    use SoftDeletes;

    protected $table = 'notification_pumk';

    protected $fillable = [
        'media',
        'modul',
        'subject',
        'trigger',
        'schedule',
        'due',
        'to',
        'cc',
        'bcc',
        'message',
        'is_active',
        'created_by',
        'updated_by',
    ];

    /**
     * Get notification rule for email based on module and trigger
     *
     * @param string $module
     * @param string $trigger
     * @return self|null
     */
    public static function getNotificationRule($module, $trigger, $media='email')
    {
        return self::where('media', $media)
                  ->where('modul', $module)
                  ->where('trigger', $trigger)
                  ->where('is_active', 1)
                  ->whereNull('deleted_at')
                  ->first();
    }

    /**
     * Send an email notification
     *
     * @param mixed $data Data containing recipient information
     * @return bool
     */
    public function sendEmail($data=[])
    {
        try {
            // Get primary recipient email
            $to = $this->to ?  array_filter(array_map('trim', explode(';', $this?->to))) : [];

            // If we have specific email from data user
            if (isset($data['email'])) {
                $to[] = $data['email'];
            }

            // Make sure we have at least one recipient
            if (empty($to)) {
                Log::channel('email_log')->warning('Email notification has no recipients: ' . $this->id);
                return false;
            }

            // Get CC and BCC
            $cc = $this->cc ?  array_filter(array_map('trim', explode(';', $this?->cc))) : [];
            $bcc = $this->bcc ?  array_filter(array_map('trim', explode(';', $this?->bcc))) : [];

            // Format message with variables from data
            $message = $this->message;
            $subject = $this->subject;

            // Send email using Laravel Mail facade
            Mail::send('emails.notification', ['content' => $message, 'subject' => $subject], function ($mail) use ($to, $cc, $bcc, $subject) {
                $mail->to($to);

                if (!empty($cc)) {
                    $mail->cc($cc);
                }

                if (!empty($bcc)) {
                    $mail->bcc($bcc);
                }

                $mail->subject($subject);
            });

            Log::channel('email_log')->info('Email notification sent successfully: ' . $this->id);
            return true;
        } catch (\Exception $e) {
            Log::error('Failed to send email notification: ' . $e->getMessage());
            return false;
        }
    }
}
