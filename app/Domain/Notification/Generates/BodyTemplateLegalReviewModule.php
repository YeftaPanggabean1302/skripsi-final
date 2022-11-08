<?php

namespace App\Domain\Notification\Generates;

use App\Domain\Notification\Services\BaseGenerateBodyNotification;

class BodyTemplateLegalReviewModule extends BaseGenerateBodyNotification
{
    /**
     * Set default value request_number
     *
     * @return string
     */
    protected function requestNumber(): string
    {
        return $this->event->data->legal_review_number;
    }

    /**
     * Set default value request_type
     *
     * @return string
     */
    protected function requestType(): string
    {
        return 'Legal Review';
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
        $url = "/legal-reviews/{$this->event->data->id}";

        return '<a href="' . url($url) . '">' . url($url) . '</a>';
    }


    /**
     * Set default value link original
     *
     * @return string
     */
    protected function linkOriginal(): string
    {
        return url("/legal-reviews/{$this->event->data->id}");
    }
}
