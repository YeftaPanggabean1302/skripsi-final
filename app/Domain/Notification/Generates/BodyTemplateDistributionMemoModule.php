<?php

namespace App\Domain\Notification\Generates;

use App\Domain\Notification\Services\BaseGenerateBodyNotification;

class BodyTemplateDistributionMemoModule extends BaseGenerateBodyNotification
{
    /**
     * Set default value request_number
     *
     * @return string
     */
    protected function requestNumber(): string
    {
        return $this->event->data->memo_number;
    }

    /**
     * Set default value request_type
     *
     * @return string
     */
    protected function requestType(): string
    {
        return 'Memo Penyaluran';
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
        return $this->event->data->createdBy?->name;
    }

    /**
     * Set default value link original
     *
     * @return string
     */
    protected function linkOriginal(): string
    {
        return url("/distribution-memos/{$this->event->data->id}");
    }
}
