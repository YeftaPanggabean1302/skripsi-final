<?php

namespace App\Services\TJSL;

use App\Domain\TJSL\Notification\ReminderTJSl as NotificationReminderTJSl;

class ChangePICNotification
{
    public function sendNotificationSystem($class, $recipient = [], $messages = '')
    {

        try {
            $dataSystemNotification = [
                'requestable_type' => $class::class,
                'requestable_id' => $class->id,
                'message' => $messages,
                'to_user' => json_encode($recipient),
            ];

            NotificationReminderTJSl::create($dataSystemNotification);
        } catch (\Exception $e) {

            $logDir = storage_path('logs/covenant/notification');
            if (!is_dir($logDir)) {
                mkdir($logDir, 0777, true);
            }
            $logFile = $logDir . '/' . date('Ymd') . '-error.log';
            file_put_contents(
                $logFile,
                '[' . date('Y-m-d H:i:s') . '] ' . $e->getMessage() . PHP_EOL,
                FILE_APPEND
            );
        }
    }
}
