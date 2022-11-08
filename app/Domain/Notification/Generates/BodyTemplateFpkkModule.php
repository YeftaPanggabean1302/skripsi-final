<?php

namespace App\Domain\Notification\Generates;

use App\Domain\Notification\Services\BaseGenerateBodyNotification;

class BodyTemplateFpkkModule extends BaseGenerateBodyNotification
{
    /**
     * Set default value request_number
     *
     * @return string
     */
    protected function requestNumber(): string
    {
        return $this->event->data->fpkk_number;
    }

    /**
     * Set default value request_type
     *
     * @return string
     */
    protected function requestType(): string
    {
        return 'FPKK';
    }

    /**
     * Set default value request_status
     *
     * @return string
     */
    protected function requestStatus(): string
    {
        return $this->event->data->status;
    }

    /**
     * Set default value request_name
     *
     * @return string
     */
    protected function requestName(): string
    {
        return $this->event->data->createdBy->name;
    }

    /**
     * Set default value link
     *
     * @return string
     */
    protected function link(): string
    {
        $url = "/fpkks/{$this->event->data->id}";

        return '<a href="' . url($url) . '">' . url($url) . '</a>';
    }

    /**
     * Set default value link original
     *
     * @return string
     */
    protected function linkOriginal(): string
    {
        return url("/fpkks/{$this->event->data->id}");
    }
}
