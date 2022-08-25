<?php

namespace App\Domain\Proposal\Applications;

use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Services\TemplateFormService;
use App\Domain\Proposal\Services\SurveyService;

class SurveyApplication
{
    public function __construct(
        private readonly TemplateFormService $templateFormService,
        private readonly SurveyService $surveyService,
    )
    {
    }

    /**
     * Dapatkan data path attachment yang terbaru dari template form berdasarkan nama Survey
     *
     * @return string
     */
    public function getPathTemplateForm(): string
    {
        $templateForm = $this->templateFormService->findByName(TemplateFormNameType::FIELD_SURVEY);
        $attachment = $templateForm->attachments->first();

        return $attachment->upload_file;
    }

    /**
     * Create new data from request
     *
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function create(array $attributes): void
    {
        $attributes = collect($attributes);

        $this->surveyService->createWithAttachment(
            $attributes->except('file_survey')->toArray(),
            $attributes->only('file_survey')->toArray(),
        );
    }

    /**
     * Get data by ID
     *
     * @param int $id
     * @return \App\Domain\Proposal\Models\Survey
     */
    public function find(int $id): \App\Domain\Proposal\Models\Survey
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
            $attributes->except('file_survey')->toArray(),
            $attributes->only('file_survey')->toArray(),
        );
    }
}
