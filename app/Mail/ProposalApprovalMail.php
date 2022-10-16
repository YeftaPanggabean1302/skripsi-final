<?php

namespace App\Mail;

use App\Domain\Notification\Services\NotificationBodyService;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ProposalApprovalMail extends Mailable implements ShouldQueue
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
        $mail = $this->view('mail.proposal-approval', [
            'body' => (new NotificationBodyService($this->notificationSetting->body, $this->data))->render(),
        ]);

        if (!empty($this->notificationSetting->cc)) {
            $mail->cc(explode(',', $this->notificationSetting->cc));
        }

        if (!empty($this->notificationSetting->bcc)) {
            $mail->bcc(explode(',', $this->notificationSetting->bcc));
        }

        return $mail->subject('[Proposal] Persetujuan ' . $this->data['phase']);
    }
}
