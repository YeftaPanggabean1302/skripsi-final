<?php

namespace App\Notifications;

use App\Domain\Whatsapp\Services\WhatsappTemplate;
use App\Notifications\Channels\Whatsapp;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Notification;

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
        $data = [
            'user_name' => $notifiable->name,
            ...$this->data,
        ];

        return (new WhatsappTemplate())
            ->setReceivers([$notifiable->whatsapp_number])
            ->setTemplateName($this->notificationSetting->template_name)
            ->setTemplateNamespace($this->notificationSetting->template_namespace)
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
            'data' => [
                'user_name' => $notifiable->name,
                ...$this->data,
            ],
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
