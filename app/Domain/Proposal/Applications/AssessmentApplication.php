<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Services\AssessmentService;
use Illuminate\Database\Eloquent\Model;

class AssessmentApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly AssessmentService   $assessmentService
    ) {
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama ASSESSMENT
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::ASSESSMENT);
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1
            ? url("/commons/attachment/show/{$split[0]}/{$split[1]}")
            : null;
    }

    /**
     * Create new data from request
     *
     * @param array $attributes
     * @return Assessment
     * @throws \Throwable
     */
    public function create(array $attributes): Assessment
    {
        $attributes = collect($attributes);

        return $this->assessmentService->createWithSkipApproval(
            $attributes->except('upload_file', 'approved_budget')->toArray(),
            $attributes->only('approved_budget')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return Model|Assessment
     */
    public function find(int $id): Model|Assessment
    {
        return $this->assessmentService->findById($id);
    }

    /**
     * Update data from request
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(int $id, array $attributes): void
    {
        $this->assessmentService->updateWithAttachment(
            $this->find($id),
            $attributes,
        );
    }
}
