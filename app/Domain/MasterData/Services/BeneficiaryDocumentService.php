<?php

namespace App\Domain\MasterData\Services;

use App\Domain\MasterData\Enums\SupportDocumentModuleEnum;
use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;
use App\Domain\MasterData\Models\BeneficiaryDocument;

class BeneficiaryDocumentService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'beneficiary',
        'supportDocument',
        'attachments',
    ];

    public function __construct(
        private BeneficiaryDocument $beneficiaryDocument
    )
    {
        parent::__construct($beneficiaryDocument);
    }

    /**
     * Fungsi ini untuk menyimpan data beneficiary document dan attachments
     *
     * @param array $attrBeneficiaryDocuments
     * @param array $attrAttachments
     * @return void
     */
    public function createWithAttachment(array $attrBeneficiaryDocuments, array $attrAttachments): void
    {
        DB::transaction(function () use ($attrBeneficiaryDocuments, $attrAttachments) {
            $this->beneficiaryDocument->fill($attrBeneficiaryDocuments);
            $this->beneficiaryDocument->saveOrFail();
            $this->beneficiaryDocument->attachments()->create($attrAttachments);

            return $this->beneficiaryDocument;
        });
    }

    /**
     * Fungsi ini untuk memperbaharui data beneficiary document dan tetap menambah data attachments
     *
     * @param BeneficiaryDocument $beneficiaryDocument
     * @param array $attrBeneficiaryDocuments
     * @param array $attrAttachments
     * @return void
     */
    public function updateWithAttachment(BeneficiaryDocument $beneficiaryDocument, array $attrbeneficiaryDocument, array $attrAttachments): void
    {
        DB::transaction(function () use ($beneficiaryDocument, $attrbeneficiaryDocument, $attrAttachments) {
            $beneficiaryDocument->fill($attrbeneficiaryDocument);
            $beneficiaryDocument->saveOrFail();
            $beneficiaryDocument->attachments()->create($attrAttachments);

            return $this->beneficiaryDocument;
        });
    }
}
