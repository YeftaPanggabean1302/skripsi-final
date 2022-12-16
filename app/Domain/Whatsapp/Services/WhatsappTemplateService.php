<?php

namespace App\Domain\Whatsapp\Services;

use App\Domain\Whatsapp\Models\WhatsappTemplate;

class WhatsappTemplateService
{
    public function __construct(private readonly WhatsappTemplate $whatsappTemplate)
    {
    }

    /**
     * Service find data by ID
     *
     * @param int $id
     * @return WhatsappTemplate
     */
    public function findById(int $id): WhatsappTemplate
    {
        return $this->whatsappTemplate->findOrFail($id);
    }

    /**
     * Service create data with attributes
     *
     * @param array $attributes
     * @return WhatsappTemplate
     */
    public function create(array $attributes): WhatsappTemplate
    {
        return tap($this->whatsappTemplate->newModelInstance($attributes), function ($instance) {
            $instance->save();
        });
    }

    /**
     * Service update data with attributes
     *
     * @param WhatsappTemplate $whatsappTemplate
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function update(WhatsappTemplate $whatsappTemplate, array $attributes): void
    {
        $whatsappTemplate->updateOrFail($attributes);
    }

    /**
     * Service get all data
     *
     * @param array $columns
     * @return \Illuminate\Database\Eloquent\Collection|static[]
     */
    public function findAll(array $columns = ['*']): \Illuminate\Database\Eloquent\Collection
    {
        return $this->whatsappTemplate->get($columns);
    }
}
