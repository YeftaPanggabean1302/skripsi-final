<?php

namespace App\Domain\Notification\Services;

use Illuminate\Support\Str;

class NotificationBodyService
{
    public function __construct(public string $body, public mixed $data)
    {
    }

    /**
     * Render body dynamic variable
     *
     * @return array|string|null
     */
    public function render(): array|string|null
    {
        return preg_replace_callback('/:[a-z0-9_.]+/', function ($matches) {
            if (count($matches) > 0) {
                foreach ($matches as $match) {
                    $removeColon = str_replace(':', '', $match);
                    $firstDot = Str::before($removeColon, '.');
                    $nextDot = Str::after($removeColon, '.');

                    return $this->data[$firstDot][$nextDot] ?? "";
                }
            }

            return null;
        }, $this->body);
    }
}
