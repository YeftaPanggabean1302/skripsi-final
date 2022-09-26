<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\TemplateForm;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Collection;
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

    public function __construct(private readonly TemplateForm $templateForm)
    {
        parent::__construct($this->templateForm);
    }

    /**
     * Fungsi ini untuk menyimpan data template forms dan attachments
     *
     * @param array $attrTemplateForms
     * @param array $attrAttachments
     * @return void
     * @throws \Throwable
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
     * @throws \Throwable
     */
    public function updateWithAttachment(TemplateForm $templateForm, array $attrTemplateForms, array $attrAttachments): void
    {
        $templateForm->touch();
        DB::transaction(function () use ($templateForm, $attrTemplateForms, $attrAttachments) {
            $templateForm->fill($attrTemplateForms);
            $templateForm->saveOrFail();
            $templateForm->attachments()->create($attrAttachments);

            return $this->templateForm;
        });
    }

    /**
     * Dapatkan data berdasarkan field name
     *
     * @param string $name
     * @return TemplateForm
     */
    public function findByName(string $name): TemplateForm
    {
        return $this->templateForm->whereName($name)->with($this->with)->firstOrFail();
    }

    /**
     * Dapatkan data terbaru berdasarkan field name 
     *
     * @param integer $name
     * @return Collection
     */
    public function findLatest(string $name): Collection
    {
        $template = ($this->templateForm->with('attachments')->whereName($name)->latest()->first());
        return $template->attachments;
    }
}
