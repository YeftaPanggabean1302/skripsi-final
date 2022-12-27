<?php

namespace App\Notifications;

use App\Domain\Notification\Enums\LogChannel;
use App\Domain\Whatsapp\Services\WhatsappTemplate;
use App\Notifications\Channels\Whatsapp;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\Log;

class ViaWhatsappNotification extends Notification implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new notification instance.
     *
     * @return void
     */
    public function __construct(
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
    public function via($notifiable)
    {
        return [
            Whatsapp::class,
            'database',
        ];
    }

    /**
     * Get the whatsapp representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return mixed
     */
    public function toWhatsapp($notifiable)
    {
        $data = collect([
            'user_name' => $notifiable->name,
            ...$this->data,
        ])->forget('link')->toArray();

        Log::channel(LogChannel::WHATSAPP)->info("========> {$notifiable->whatsapp_number} <========");
        Log::channel(LogChannel::WHATSAPP)->info("To : {$notifiable->email}");
        Log::channel(LogChannel::WHATSAPP)->info("Request Data : " . print_r($data, true));

        return (new WhatsappTemplate())
            ->setReceivers([$notifiable->whatsapp_number])
            ->setTemplateName($this->notificationSetting->whatsappTemplate->name)
            ->setTemplateNamespace($this->notificationSetting->whatsappTemplate->namespace)
            ->setBody($data);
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
        return config('smi.send_notification_whatsapp');
    }
}
