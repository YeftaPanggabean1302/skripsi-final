<?php

namespace App\Domain\Transaction\Services;

use App\Domain\Transaction\Models\Pks;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;

class DraftPksService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'proposal',
        'beneficiaryDocuments',
        'attachmentSheets',
    ];

    public function __construct(private readonly Pks $pks)
    {
        parent::__construct($pks);
    }

    /**
     * Service aksi untuk menyimpan data bersama dengan attachment
     *
     * @param array $attributes
     * @param array $pivotIds
     * @param array $attrAttchments
     * @return Pks
     * @throws \Throwable
     */
    public function createWithAttachment(array $attributes, array $pivotIds, array $attrAttchments): Pks
    {
        return DB::transaction(function () use ($attributes, $pivotIds, $attrAttchments) {
            return tap($this->pks->newModelInstance($attributes), function ($instance) use ($pivotIds, $attrAttchments) {
                $instance->save();
                $instance->beneficiaryDocuments()->sync($pivotIds);
                $instance->attachmentSheets()->create($attrAttchments);
            });
        });
    }

    public function createOrUpdateWithAttachment(array $attributes, array $pivotIds, array $attrAttchments, int $id = null, bool $isAutosave = false): Pks 
    {
        return DB::transaction(function () use ($id, $attributes, $pivotIds, $attrAttchments, $isAutosave) {
            if(!empty($id) || $id != null) {
                return tap($this->pks->findOrFail($id), function ($instance) use ($attributes, $pivotIds, $attrAttchments, $isAutosave) {
                    requestLogTransaction('draft-pks-update', $attributes, $instance->toArray());
                    
                    activity()->disableLogging();

                    $instance->update($attributes);
                    $instance->beneficiaryDocuments()->sync($pivotIds);
                    if (!empty($attrAttchments['upload_file'])) {
                        $instance->attachmentSheets()->create($attrAttchments);
                    }

                    if(!$isAutosave) {
                        activity()->enableLogging();
                        activityLogCustom(true, $instance, 'Mengubah data Draft PKS', 'updated');
                    }
                });
            } 

            return tap($this->pks->newModelInstance($attributes), function ($instance) use ($pivotIds, $attrAttchments) {
                $instance->save();

                if(count($pivotIds) > 0) {
                    $instance->beneficiaryDocuments()->sync($pivotIds);
                }
                if (!empty($attrAttchments['upload_file'])) {
                    $instance->attachmentSheets()->create($attrAttchments);
                }
            });
        });
    }

    /**
     * Service aksi untuk update data bersama attachment
     *
     * @param int $id
     * @param array $attributes
     * @param array $pivotIds
     * @param array $attrAttchments
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(int $id, array $attributes, array $pivotIds, array $attrAttchments): void
    {
        DB::transaction(function () use ($id, $attributes, $pivotIds, $attrAttchments) {
            return tap($this->pks->findOrFail($id), function ($instance) use ($attributes, $pivotIds, $attrAttchments) {
                $instance->update($attributes);
                $instance->beneficiaryDocuments()->sync($pivotIds);
                if (!empty($attrAttchments['upload_file'])) {
                    $instance->attachmentSheets()->create($attrAttchments);
                }
            });
        });
    }
}
