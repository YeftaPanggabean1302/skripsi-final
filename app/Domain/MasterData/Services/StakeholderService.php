<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Enums\StakeholderTitleEnum;
use App\Domain\MasterData\Models\ShermaGroupStakeholder;
use App\Domain\MasterData\Models\ShermaStakeholder;
use App\Domain\MasterData\Models\Stakeholder;
use App\Shareds\GenerateAdditionalField;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class StakeholderService
{
    /**
     * Initiate new instance
     *
     * @var Stakeholder
     */
    public $model;

    public function __construct(
        public readonly Stakeholder $stakeholder
    ) {
        $this->model = $stakeholder;
    }

    /**
     * Find all stakeholder
     *
     * @return Collection
     */
    public function findAll(): Collection
    {
        return $this->stakeholder->get();
    }

    /**
     * Find stakeholder by ID
     *
     * @param integer $id
     * @return Stakeholder
     * @throws \Illuminate\Database\Eloquent\ModelNotFoundException
     */
    public function findById(int $id): Stakeholder
    {
        return $this->stakeholder->findOrFail($id);
    }

    /**
     * Reverse attribute for optimize value for database
     *
     * @param ShermaStakeholder $shermaStakeholder
     * @param array $attributes
     * @return array
     */
    public function reverceToKeys(ShermaStakeholder $shermaStakeholder, array $attributes): array
    {
        $newAttributes = [];
        $attributes = array_keys($attributes);
        foreach ($attributes as $key) {
            switch ($key) {
                case 'position':
                    $newAttributes['department'] = $shermaStakeholder->{$key};
                    break;
                case 'phone_number':
                    $newAttributes['mobile'] = $shermaStakeholder->{$key};
                    break;
                case 'email':
                    $newAttributes['email1'] = $shermaStakeholder->{$key};
                    break;
                case 'name':
                    $newAttributes['proposer'] = $shermaStakeholder->{$key};
                    break;
                case 'scr_division':
                    $newAttributes[$key] = $shermaStakeholder->{$key};
                    break;
                case 'additional':
                    // set attribute json to field
                    $additionalFields = json_decode($shermaStakeholder->{$key}, true);
                    foreach ($additionalFields as $additionalField) {
                        $newAttributes['title'] = $this->serializeFieldValueToAttribute($additionalField, 'Title');
                        $newAttributes['institution'] = $this->serializeFieldValueToAttribute($additionalField, 'Institusi');
                        $newAttributes['directorate'] = $this->serializeFieldValueToAttribute($additionalField, 'Direktorat');
                        $newAttributes['address'] = $this->serializeFieldValueToAttribute($additionalField, 'Alamat');
                        $newAttributes['name'] = $this->serializeFieldValueToAttribute($additionalField, 'PIC/CP');
                    }
                    break;
            }
        }

        return $newAttributes;
    }

    /**
     * Create new stakeholder
     *
     * @param array $attributes
     * @return Model
     * @throws \Throwable
     */
    public function createWithSync(array $attributes): Model
    {
        $attributes = array_merge($attributes, [
            'sherma_stakeholder_id' => Str::uuid()->toString()
        ]);

        return DB::transaction(function () use ($attributes) {
            return tap($this->stakeholder->newModelInstance($attributes), function (Stakeholder $instance) {
                $instance->save();
                $this->syncSingleToSherma($instance);
            });
        });
    }

    /**
     * Update stakeholder
     *
     * @param Stakeholder $stakeholder
     * @param array $attributes
     * @param bool $isUpdate
     * @return void
     * @throws \Throwable
     */
    public function updateWithSync(Stakeholder $stakeholder, array $attributes, bool $isUpdate = false): void
    {
        DB::transaction(function () use ($stakeholder, $attributes, $isUpdate) {
            return tap($stakeholder->update($attributes), fn () => $this->syncSingleToSherma($stakeholder, $isUpdate));
        });
    }

    /**
     * Fungsi ini untuk mengintegrasi data stakeholders ke db sherma stakeholders
     *
     * @return void
     * @throws \Throwable
     */
    public function syncToSherma(): void
    {
        if (!config('smi.sherma_sync_on')) {
            return;
        }

        DB::transaction(function () {
            $stakeholders = $this->findAll();
            foreach ($stakeholders->chunk(30) as $items) {
                foreach ($items as $item) {
                    $this->syncSingleToSherma($item);
                }
            }
        });
    }

    /**
     * Fungsi ini untuk mengintegrasi single data stakeholder ke db sherma stakeholders
     *
     * @param Stakeholder $stakeholder
     * @param bool $isUpdate
     * @return void
     * @throws \Throwable
     */
    public function syncSingleToSherma(Stakeholder $stakeholder, bool $isUpdate = false): void
    {
        if (!config('smi.sherma_sync_on')) {
            return;
        }

        DB::transaction(function () use ($stakeholder, $isUpdate) {
            $shermaGroupStakeholder = ShermaGroupStakeholder::onyTjsl()->first();
            $sherma_stakeholder_id = $stakeholder->sherma_stakeholder_id;
            $arrays = [
                'position' => $stakeholder->department,
                'phone_number' => $stakeholder->mobile,
                'email' => $stakeholder->email1,
                'additional' => json_encode($this->additionalFields($stakeholder)),
                'name' => $stakeholder->proposer,
                'scr_division' => $stakeholder->scr_division,
            ];

            if ($shermaStakeholder = ShermaStakeholder::find($sherma_stakeholder_id)) {
                $shermaStakeholder->fill($arrays);

                if ($shermaStakeholder->isDirty('name') && $isUpdate) {
                    // update to local stakeholder & update to sherma stakeholder
                    $stakeholder->update();
                    $shermaStakeholder->update();
                } elseif ($shermaStakeholder->isDirty('name') && !$isUpdate) {
                    // update to local stakeholder from sherma
                    $newShermaStakeholder = ShermaStakeholder::find($sherma_stakeholder_id);
                    $stakeholder->update($this->reverceToKeys($newShermaStakeholder, $shermaStakeholder->getDirty()));
                } else {
                    // update or create to sherma stakeholder
                    $shermaStakeholder->update();
                }
            } else {
                ShermaStakeholder::firstOrCreate(['id' => $sherma_stakeholder_id], $arrays)
                    ->shermaGroupStakeholders()
                    ->sync($shermaGroupStakeholder->id);
            }
        });
    }

    /**
     * Fungsi ini untuk mengubah key array menjadi value dan sebaliknya
     *
     * @param array $additionalField
     * @param string $label
     * @return string|null
     */
    private function serializeFieldValueToAttribute(array $additionalField, string $label): string|null
    {
        if ($additionalField['label'] === $label) {
            return $additionalField['answer'];
        }

        return null;
    }

    /**
     * Generate additional fields
     *
     * @param Stakeholder $stakeholder
     * @return array
     */
    private function additionalFields(Stakeholder $stakeholder): array
    {
        return [
            (new GenerateAdditionalField('Title', 'radio_button'))
                ->required()
                ->options(StakeholderTitleEnum::additionalField())
                ->tooltip('Bapak/Ibu/Mr./Mrs./Ms.')
                ->value($stakeholder->title)
                ->render(),

            (new GenerateAdditionalField('Institusi'))
                ->subType('free_text')
                ->tooltip('Silakan input nama perusahaan atau institusi Stakeholder')
                ->value($stakeholder->institution)
                ->render(),

            (new GenerateAdditionalField('Direktorat'))
                ->subType('free_text')
                ->tooltip('Silakan input nama direktorat Stakeholder')
                ->value($stakeholder->directorate)
                ->render(),

            (new GenerateAdditionalField('Alamat', 'paragraph'))
                ->tooltip('Silakan input alamat perusahaan atau institusi Stakeholder')
                ->value($stakeholder->address)
                ->render(),

            (new GenerateAdditionalField('PIC/CP'))
                ->subType('free_text')
                ->tooltip('Silakan input nama Person In Charge atau Contact Person Stakeholder')
                ->value($stakeholder->name)
                ->render(),
        ];
    }
}
