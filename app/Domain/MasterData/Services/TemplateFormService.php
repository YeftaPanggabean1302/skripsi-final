<?php

namespace App\Domain\MasterData\Services;

use App\Domain\Common\Models\Attachment;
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
        'attachment',
    ];

    public function __construct(
        private TemplateForm $templateForm,
        private Attachment $attachment
    )
    {
        parent::__construct($this->templateForm);
    }

    public function createWithAttachment(array $attrTemplateForms, array $attrAttachments): void
    {
        DB::transaction(function () use ($attrTemplateForms, $attrAttachments) {
            $this->templateForm->fill($attrTemplateForms);
            $this->templateForm->saveOrFail();

            $this->attachment->fill($attrAttachments);
            $this->templateForm->attachment()->save($this->attachment);

            return $this->templateForm;
        });
    }

    public function updateWithAttachment(TemplateForm $templateForm, array $attrTemplateForms, array $attrAttachments): void
    {
        DB::transaction(function () use ($templateForm, $attrTemplateForms, $attrAttachments) {
            $templateForm->fill($attrTemplateForms);
            $templateForm->saveOrFail();
            $templateForm->attachment()->update($attrAttachments);

            return $this->templateForm;
        });
    }
}
