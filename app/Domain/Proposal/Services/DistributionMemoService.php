<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Models\DistributionMemo;

class DistributionMemoService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = ['attachments'];

    public function __construct(private readonly DistributionMemo $distributionMemo)
    {
        parent::__construct($distributionMemo);
    }

    /**
     * Fungsi ini untuk menyimpan data memo penyaluran dan attachments
     *
     * @param array $attrdistributionMemo
     * @param array $attrAttachments
     * @return void
     */
    public function createWithAttachment(array $attrDistributionMemo, array $attrAttachments): void
    {
        DB::transaction(function () use ($attrDistributionMemo, $attrAttachments) {
            $this->distributionMemo->fill($attrDistributionMemo);
            $this->distributionMemo->saveOrFail();
            $this->distributionMemo->attachments()->create($attrAttachments);

            return $this->distributionMemo;
        });
    }

    /**
     * Fungsi ini untuk memperbaharui data memo penyaluran dan tetap menambah data attachments
     *
     * @param DistributionMemo $distributionMemo
     * @param array $attrdistributionMemo
     * @param array $attrAttachments
     * @return void
     */
    public function updateWithAttachment(DistributionMemo $distributionMemo, array $attrDistributionMemo, array $attrAttachments): void
    {
        DB::transaction(function () use ($distributionMemo, $attrDistributionMemo, $attrAttachments) {
            $distributionMemo->fill($attrDistributionMemo);
            $distributionMemo->saveOrFail();
            $distributionMemo->attachments()->updateOrCreate($attrAttachments);

            return $this->distributionMemo;
        });
    }
}
