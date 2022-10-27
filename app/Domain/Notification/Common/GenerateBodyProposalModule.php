<?php

namespace App\Domain\Notification\Common;

use Illuminate\Support\Str;

class GenerateBodyProposalModule
{
    /**
     * Results of the body proposal module notification.
     *
     * @var array
     */
    public array $results = [];

    public function __construct(private readonly mixed $event)
    {
        $this->defaults();
    }

    /**
     * Default value results
     *
     * @return void
     */
    protected function defaults(): void
    {
        $request_name = $this->event->data->createdBy->name;
        $phase = Str::lower($this->event->data->proposal->phase);
        $url = "/proposals/{$this->event->data->proposal->id}";
        if (!$this->event->data->proposal->is_rejected) {
            $url = "/proposals/{$this->event->data->proposal->id}/$phase-detail/{$this->event->data->id}";
        }

        $this->results = [
            'request_number' => $this->event->data->proposal->proposal_number,
            'request_type' => $this->event->data->proposal->phase,
            'request_status' => $this->event->data->status,
            'request_name' => $request_name,
            'link' => '<a href="' . url($url) . '">' . url($url) . '</a>',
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
