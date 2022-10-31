<?php

namespace App\Domain\Notification\Services;

abstract class BaseGenerateBodyNotification
{
    /**
     * Results of the body proposal module notification.
     *
     * @var array
     */
    public array $results = [];

    public function __construct(protected readonly mixed $event)
    {
        $this->defaults();
    }

    /**
     * Set default value request_number
     *
     * @return string
     */
    abstract protected function requestNumber(): string;

    /**
     * Set default value request_type
     *
     * @return string
     */
    abstract protected function requestType(): string;

    /**
     * Set default value request_status
     *
     * @return string
     */
    abstract protected function requestStatus(): string;

    /**
     * Set default value request_name
     *
     * @return string
     */
    abstract protected function requestName(): string;

    /**
     * Set default value link
     *
     * @return string
     */
    abstract protected function link(): string;

    /**
     * Set default value link original
     *
     * @return string
     */
    abstract protected function linkOriginal(): string;

    /**
     * Default value results
     *
     * @return void
     */
    protected function defaults(): void
    {
        $this->results = [
            'request_number' => $this->requestNumber(),
            'request_type' => $this->requestType(),
            'request_status' => $this->requestStatus(),
            'request_name' => $this->requestName(),
            'link' => $this->link(),
            'link_original' => $this->linkOriginal(),
        ];
    }

    /**
     * Set generate body notification for proposal module with trigger approved/rejected
     *
     * @return $this
     */
    public function approvedRejected(): static
    {
        $approval = $this->event->data->approvals()->first();

        $this->setResults([
            'approval_name' => $approval?->approvedBy->name,
            'request_status' => $approval?->state,
        ]);

        return $this;
    }

    /**
     * Set generate body notification for proposal module with trigger feedback/revision
     *
     * @return $this
     */
    public function feedbackRevision(): static
    {
        $approval = $this->event->data->approvals()->first();

        $this->setResults([
            'feedback_notes' => $approval?->notes,
            'approval_name' => $approval?->approvedBy->name,
            'request_status' => $approval?->state,
        ]);

        return $this;
    }

    /**
     * Set results
     *
     * @param array $results
     * @return void
     */
    protected function setResults(array $results): void
    {
        $this->results = array_merge($this->results, $results);
    }

    /**
     * Send results
     *
     * @return array
     */
    public function get(): array
    {
        return $this->results;
    }
}
