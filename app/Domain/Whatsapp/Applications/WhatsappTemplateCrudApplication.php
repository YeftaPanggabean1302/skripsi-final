<?php

namespace App\Domain\Whatsapp\Applications;

use App\Domain\Whatsapp\Models\WhatsappTemplate;
use App\Domain\Whatsapp\Services\WhatsappTemplateService;

class WhatsappTemplateCrudApplication
{
    public function __construct(
        private readonly WhatsappTemplateService $whatsappTemplateService,
    ) {
    }

    /**
     * Layer create action
     *
     * @param array $attributes
     * @return WhatsappTemplate
     */
    public function create(array $attributes): WhatsappTemplate
    {
        return $this->whatsappTemplateService->create($attributes);
    }

    /**
     * Layer get single data by ID
     *
     * @param int $id
     * @return WhatsappTemplate
     */
    public function findById(int $id): WhatsappTemplate
    {
        return $this->whatsappTemplateService->findById($id);
    }

    /**
     * Layer update action
     *
     * @param int $id
     * @param array $attributes
     * @return void
     */
    public function update(int $id, array $attributes): void
    {
        $data = $this->findById($id);
        $this->whatsappTemplateService->update($data, $attributes);
    }
}
