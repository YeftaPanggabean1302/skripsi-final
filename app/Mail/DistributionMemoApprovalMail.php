<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class DistributionMemoApprovalMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     *
     * @return void
     */
    public function __construct(
        public $data,
        public $notificationSetting
    )
    {
    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build(): static
    {
        $subject = renderDoubleCurlyBrackets($this->notificationSetting->subject, $this->data);
        $mail = $this->view('mail.distribution-memo-approval', [
            'body' => renderDoubleCurlyBrackets($this->notificationSetting->body, $this->data),
        ]);

        if (!empty($this->notificationSetting->cc)) {
            $mail->cc(explode(',', $this->notificationSetting->cc));
        }

        if (!empty($this->notificationSetting->bcc)) {
            $mail->bcc(explode(',', $this->notificationSetting->bcc));
        }

        return $mail->subject($subject);
    }
}
