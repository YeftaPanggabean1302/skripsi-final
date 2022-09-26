<?php

namespace App\Domain\Transaction\Services;

use App\Domain\Transaction\Models\Pks;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;

class PksService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'proposal',
        'beneficiaryDocuments',
        'attachmentSheet',
        'attachmentFinal',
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
     * @return mixed
     * @throws \Throwable
     */
    public function createWithAttachment(array $attributes, array $pivotIds, array $attrAttchments): mixed
    {
        return DB::transaction(function () use ($attributes, $pivotIds, $attrAttchments) {
            return tap($this->pks->newModelInstance($attributes), function ($instance) use ($pivotIds, $attrAttchments) {
                $instance->save();
                $instance->beneficiaryDocuments()->sync($pivotIds);
                $instance->attachmentSheet()->create($attrAttchments);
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
                    $instance->attachmentSheet()->update($attrAttchments);
                }
            });
        });
    }
}
