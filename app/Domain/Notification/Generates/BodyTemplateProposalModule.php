<?php

namespace App\Domain\Notification\Generates;

use App\Domain\Notification\Services\BaseGenerateBodyNotification;
use App\Domain\Proposal\Enums\ProposalPhaseType;
use App\Domain\Proposal\Enums\ProposalType;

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
        if (!$this->event->data->proposal->is_rejected) {
            if ($this->event->data->proposal->type === ProposalType::TJSL && $this->event->data->proposal->need_a_survey) {
                if ($this->event->data->proposal->phase === ProposalPhaseType::SURVEY) {
                    return ProposalPhaseType::FSA;
                } elseif ($this->event->data->proposal->phase === ProposalPhaseType::ASSESSMENT) {
                    return ProposalPhaseType::SURVEY;
                } else {
                    return ProposalPhaseType::DONE;
                }
            } elseif (in_array($this->event->data->proposal->type, [ProposalType::TJSL, ProposalType::SMI_SHARE]) && !$this->event->data->proposal->need_a_survey) {
                return $this->event->data->proposal->phase === ProposalPhaseType::ASSESSMENT ? ProposalPhaseType::FSA : ProposalPhaseType::DONE;
            }
        }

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
        return $this->event->data->createdBy?->name;
    }

    /**
     * Set default value link original
     *
     * @return string
     */
    protected function linkOriginal(): string
    {
        return url("/proposals/{$this->event->data->proposal->id}");
    }
}
