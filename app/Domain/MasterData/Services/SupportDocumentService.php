<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Models\SupportDocument;
use App\Shareds\BaseService;

class SupportDocumentService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['createdBy', 'updatedBy', 'deletedBy'];

    public function __construct(SupportDocument $SupportDocument)
    {
        parent::__construct($SupportDocument);
    }

    public function firstOrCreateByName(string $name): SupportDocument
    {
        return $this->model->firstOrCreate(['name' => $name]);
    }
}
