<?php

namespace App\Notifications;

use App\Domain\Notification\Enums\LogChannel;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\Log;

class ViaEmailNotification extends Notification implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new notification instance.
     *
     * @return void
     */
    public function __construct(
        public $class,
        public $data,
        public $notificationSetting
    ) {
    }

    /**
     * Get the notification's delivery channels.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function via(mixed $notifiable): array
    {
        return ['mail', 'database'];
    }

    /**
     * Get the mail representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return Mailable
     */
    public function toMail(mixed $notifiable): Mailable
    {
        $data = [
            'user_name' => $notifiable->name,
            ...$this->data,
        ];

        Log::channel(LogChannel::EMAIL)->info("========> {$this->class} <========");
        Log::channel(LogChannel::EMAIL)->info("To : {$notifiable->email}");
        Log::channel(LogChannel::EMAIL)->info("Request Data : " . print_r($data, true));

        return (new $this->class($data, $this->notificationSetting))->to($notifiable->email);
    }

    /**
     * Get the array representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function toArray($notifiable)
    {
        return [
            'user_name' => $notifiable->name,
            ...$this->data,
        ];
    }

    /**
     * Determine if the notification should be sent.
     *
     * @param  mixed  $notifiable
     * @param  string  $channel
     * @return bool
     */
    public function shouldSend($notifiable, $channel)
    {
        return config('smi.send_notification_email');
    }
}
