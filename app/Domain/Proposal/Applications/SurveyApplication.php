<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Models\Survey;
use App\Domain\Proposal\Services\SurveyService;
use Illuminate\Database\Eloquent\Model;

class SurveyApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly SurveyService $surveyService,
    ) {
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama Survey
     *
     * @return string|null
     */
    public function getFileLinkTemplateForm(): ?string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::FIELD_SURVEY);
        $attachment = $templateForm->attachments()->latest()->firstOrFail();
        $split = explode('/', $attachment->upload_file);

        return count($split) > 1 ? url("/commons/attachment/show/{$split[0]}/{$split[1]}") : null;
    }

    /**
     * Create new data from request
     *
     * @param array $attributes
     * @return Survey
     * @throws \Throwable
     */
    public function create(array $attributes): Survey
    {
        $attributes = collect($attributes);

        return $this->surveyService->createWithSkipApproval(
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return Model|Survey
     */
    public function find(int $id): Model|Survey
    {
        return $this->surveyService->findById($id);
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
        $attributes = collect($attributes);

        $this->surveyService->updateWithAttachment(
            $this->find($id),
            $attributes->except('upload_file')->toArray(),
            $attributes->only('upload_file')->toArray(),
        );
    }
}
