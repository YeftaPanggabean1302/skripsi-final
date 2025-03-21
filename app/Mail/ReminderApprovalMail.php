<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ReminderApprovalMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * The reminder data.
     *
     * @var array
     */
    public $data;

    /**
     * Create a new message instance.
     *
     * @return void
     */
    public function __construct(array $data)
    {
        $this->data = $data;
    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build()
    {
        $statusText = strtolower($this->data['status']) === 'disetujui' ? 'Disetujui' : 'Ditolak';

        // Use custom subject if available, otherwise use the default
        $subject = isset($this->data['custom_subject'])
            ? $this->replacePlaceholders($this->data['custom_subject'])
            : "Reminder {$this->data['reminder_name']} telah {$statusText}";

        // If we have HTML content from database, add it to the data
        if (!empty($this->data['html_content'])) {
            $this->data['custom_message'] = $this->replacePlaceholders($this->data['html_content']);
        }

        return $this->subject($subject)
                    ->view('emails.reminder-approval');
    }

    /**
     * Replace placeholders in text with actual values
     *
     * @param string $text
     * @return string
     */
    private function replacePlaceholders($text)
    {
        $placeholders = [
            '{reminder_name}' => $this->data['reminder_name'],
            '{status}' => $this->data['status'],
            '{approver}' => $this->data['approver'],
            '{approval_date}' => $this->data['approval_date'],
            '{remarks}' => $this->data['remarks'] ?? '-',
        ];

        return strtr($text, $placeholders);
    }
}
