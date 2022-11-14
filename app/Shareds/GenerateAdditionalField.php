<?php

namespace App\Shareds;

class GenerateAdditionalField
{
    /**
     * ID static from sherma
     *
     * @var string
     */
    public string $id;

    /**
     * The display label of the field.
     *
     * @var string
     */
    public string $label;

    /**
     * The field value
     *
     * @var mixed
     */
    public mixed $value;

    /**
     * The tooltip of the field.
     *
     * @var mixed
     */
    public mixed $tooltip;

    /**
     * Set ID static from sherma
     *
     * @param string|null $id
     * @return self
     */
    public function setId(?string $id): self
    {
        $this->id = $id;

        return $this;
    }

    /**
     * Set the display label of the field.
     *
     * @param string|null $label
     * @return self
     */
    public function setLabel(?string $label): self
    {
        $this->label = $label;

        return $this;
    }

    /**
     * Set the field value
     *
     * @param string|null $value
     * @return self
     */
    public function setValue(?string $value): self
    {
        $this->value = $value;

        return $this;
    }

    /**
     * Set the tooltip of the field.
     *
     * @param string|null $tooltip
     * @return self
     */
    public function setTooltip(?string $tooltip): self
    {
        $this->tooltip = $tooltip;

        return $this;
    }

    /**
     * Prepare the field for JSON serialization
     *
     * @return array
     */
    public function jsonSerialize(): array
    {
        return [
            'id' => $this->id,
            'required' => 'no',
            'reminder' => 'no',
            'label' => $this->label,
            'options' => null,
            'type' => 'short_answer',
            'subtype' => 'free_text',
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
