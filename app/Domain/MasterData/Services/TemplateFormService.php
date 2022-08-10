<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\TemplateForm;
use App\Shareds\BaseService;

class TemplateFormService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachment',
    ];

    public function __construct(private TemplateForm $templateForm)
    {
        parent::__construct($this->templateForm);
    }
}
