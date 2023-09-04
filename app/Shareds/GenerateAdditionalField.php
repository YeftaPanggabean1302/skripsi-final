<?php

namespace App\Shareds;

use Illuminate\Support\Str;
use App\Domain\MasterData\Enums\StakeholderTitleEnum;
use App\Domain\MasterData\Enums\ShermaStakeholderIdEnum;

class GenerateAdditionalField
{
    private string|null $sub_type = null;

    private string $required = 'no';

    private string $reminder = 'no';

    private array|null $options = null;

    private string|null $tooltip = null;

    private string|null $value = null;

    public function __construct(
        public string $title,
        public string $type = 'short_answer'
    )
    {}

    private function id(): string
    {
        return ShermaStakeholderIdEnum::getIdFromLabel($this->title);
    }

    public function required(bool $status = true): self
    {
        $this->required = $status ? 'yes' : 'no';

        return $this;
    }

    public function reminder(bool $status = true): self
    {
        $this->reminder = $status ? 'yes' : 'no';

        return $this;
    }

    public function options(array $options): self
    {
        $this->options = $options;

        return $this;
    }

    public function tooltip(string $tooltip): self
    {
        $this->tooltip = $tooltip;

        return $this;
    }

    public function value(?string $value = null): self
    {
        if ($this->type === 'radio_button') {
            $this->value = !empty($value) ? StakeholderTitleEnum::getIdFieldByValue($value) : null;
        } else {
            $this->value = !empty($value) ? Str::of($value)->trim() : null;
        }

        return $this;
    }

    public function subType(string $subType): self
    {
        $this->sub_type = $subType;

        return $this;
    }

    public function render(): array
    {
        return [
            'id' => $this->id(),
            'required' => $this->required,
            'reminder' => $this->reminder,
            'label' => $this->title,
            'options' => $this->options,
            'type' => $this->type,
            'subtype' => $this->sub_type,
            'tooltip' => $this->tooltip,
            'answer' => $this->value,
            'supporting_file' => [
                'file_name' => null,
                'file_path' => null,
                'file_folder' => null,
            ],
            'answer_file' => [
                'file_name' => null,
                'file_path' => null,
                'file_folder' => null,
            ],
        ];
    }
}
