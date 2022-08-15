<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\TemplateForm;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;

class TemplateFormService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
    ];

    public function __construct(private TemplateForm $templateForm)
    {
        parent::__construct($this->templateForm);
    }

    /**
     * Fungsi ini untuk menyimpan data template forms dan attachments
     *
     * @param array $attrTemplateForms
     * @param array $attrAttachments
     * @return void
     */
    public function createWithAttachment(array $attrTemplateForms, array $attrAttachments): void
    {
        DB::transaction(function () use ($attrTemplateForms, $attrAttachments) {
            $this->templateForm->fill($attrTemplateForms);
            $this->templateForm->saveOrFail();
            $this->templateForm->attachments()->create($attrAttachments);

            return $this->templateForm;
        });
    }

    /**
     * Fungsi ini untuk memperbaharui data template forms dan tetep menambah data attachments
     *
     * @param TemplateForm $templateForm
     * @param array $attrTemplateForms
     * @param array $attrAttachments
     * @return void
     */
    public function updateWithAttachment(TemplateForm $templateForm, array $attrTemplateForms, array $attrAttachments): void
    {
        DB::transaction(function () use ($templateForm, $attrTemplateForms, $attrAttachments) {
            $templateForm->fill($attrTemplateForms);
            $templateForm->saveOrFail();
            $templateForm->attachments()->create($attrAttachments);

            return $this->templateForm;
        });
    }
}
