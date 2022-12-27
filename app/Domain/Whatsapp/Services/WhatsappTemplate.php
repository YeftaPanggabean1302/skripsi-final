<?php

namespace App\Domain\Whatsapp\Services;

class WhatsappTemplate
{
    /**
     * masukkan nomor penerima
     *
     * @var array
     */
    public array $receivers = [];

    /**
     * Masukkan struktur body template
     *
     * @var array
     */
    public array $body = [];

    /**
     * Massukanan template namespace dari jatis
     *
     * @var string|null
     */
    public ?string $template_namespace;

    /**
     * Masukkan template name dari jatis
     *
     * @var string|null
     */
    public ?string $template_name;

    /**
     * Masukkan default language
     *
     * @var array
     */
    public array $language = [
        'policy' => 'deterministic',
        'code' => 'id',
    ];

    /**
     * Struktur komponen template
     *
     * @return array
     */
    public function getComponents(): array
    {
        $components = [];

        if ($this->body) {
            $components[] = [
                'type' => 'body',
                'parameters' => $this->body,
            ];
        }

        return $components;
    }

    /**
     * Set language jika ingin menggunakan bahasa lain
     *
     * @param array $language
     * @return self
     */
    public function setLanguage(array $language): self
    {
        $this->language = $language;

        return $this;
    }

    /**
     * Set receivers
     *
     * @param array|null $receivers
     * @return self
     */
    public function setReceivers(array $receivers = []): self
    {
        $this->receivers = $receivers;

        return $this;
    }

    /**
     * Set body template
     *
     * @param array $body
     * @return self
     */
    public function setBody(array $body): self
    {
        $newBody = [];
        $orderLists = explode(',', config('smi.order_lists_whatsapp_body'));
        foreach ($orderLists as $list) {
            $newBody[$list] = $body[$list];
        }

        $this->body = collect($newBody)->values()->map(fn ($value) => [
            'type' => 'text',
            'text' => $value,
        ])->toArray();

        return $this;
    }

    /**
     * Set template namespace
     *
     * @param string|null $template_namespace
     * @return self
     */
    public function setTemplateNamespace(?string $template_namespace): self
    {
        $this->template_namespace = $template_namespace;

        return $this;
    }

    /**
     * Set template name
     *
     * @param string|null $template_name
     * @return self
     */
    public function setTemplateName(?string $template_name): self
    {
        $this->template_name = $template_name;

        return $this;
    }
}
