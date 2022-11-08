<?php

namespace App\Domain\Notification\Generates;

use App\Domain\Notification\Services\BaseGenerateBodyNotification;
use Illuminate\Support\Str;

class BodyTemplateProposalModule extends BaseGenerateBodyNotification
{
    /**
     * Set default value request_number
     *
     * @return string
     */
    protected function requestNumber(): string
    {
        return $this->event->data->proposal->proposal_number;
    }

    /**
     * Set default value request_type
     *
     * @return string
     */
    protected function requestType(): string
    {
        return $this->event->data->proposal->phase;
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
        $phase = Str::lower($this->event->data->proposal->phase);
        $url = "/proposals/{$this->event->data->proposal->id}";
        if (!$this->event->data->proposal->is_rejected) {
            $url = "/proposals/{$this->event->data->proposal->id}/$phase-detail/{$this->event->data->id}";
        }

        return '<a href="' . url($url) . '">' . url($url) . '</a>';
    }

    /**
     * Set default value link original
     *
     * @return string
     */
    protected function linkOriginal(): string
    {
        $phase = Str::lower($this->event->data->proposal->phase);
        $url = "/proposals/{$this->event->data->proposal->id}";
        if (!$this->event->data->proposal->is_rejected) {
            $url = "/proposals/{$this->event->data->proposal->id}/$phase-detail/{$this->event->data->id}";
        }

        return url($url);
    }
}
