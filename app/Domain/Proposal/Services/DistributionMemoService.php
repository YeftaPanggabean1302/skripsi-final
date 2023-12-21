<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Enums\ProposalStatus;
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
     * Fungsi ini untuk memperbaharui data memo penyaluran dan tetap menambah data attachments
     *
     * @param DistributionMemo $distributionMemo
     * @param array $attrdistributionMemo
     * @param array $attrAttachments
     * @return void
     */
    public function updateWithAttachment(DistributionMemo $distributionMemo, array $attrDistributionMemo, array $attrAttachments = [], bool $isAutosave = false): void
    {
        requestLogTransaction('distribution-memo-update', $attrDistributionMemo, $distributionMemo->toArray());

        DB::transaction(function () use ($distributionMemo, $attrDistributionMemo, $attrAttachments, $isAutosave) {
            activity()->disableLogging();
            $distributionMemo->update($attrDistributionMemo);

            if(!empty($attrAttachments['upload_file'])) {
                $distributionMemo->attachments()->updateOrCreate($attrAttachments);
            }

            if ($attrDistributionMemo['status'] === ProposalStatus::DONE) {
                $distributionMemo->update([
                    'attachment_final_id' => $distributionMemo->attachments()->latest()->value('id'),
                    'status' => ProposalStatus::DONE
                ]);
            }

            if(!$isAutosave) {
                activity()->enableLogging();
                activityLogCustom(true, $distributionMemo, 'Mengubah data Memo Penyaluran', 'updated');
            }
        });
    }

    /**
     * Fungsi ini untuk menyimpan data memo penyaluran dan attachments with condition skip approval
     *
     * @param array $attrdistributionMemo
     * @param array $attrAttachments
     * @return DistributionMemo
     */
    public function createWithSkipApproval(array $attrDistributionMemo, array $attrAttachments = []): DistributionMemo
    {
        return DB::transaction(function () use ($attrDistributionMemo, $attrAttachments) {
            return tap($this->distributionMemo->newModelInstance($attrDistributionMemo), function (DistributionMemo $instance) use ($attrDistributionMemo, $attrAttachments) {
                $instance->save();
                if(!empty($attrAttachments['upload_file'])) {
                    $instance->attachments()->create($attrAttachments);
                }

                if ($attrDistributionMemo['status'] === ProposalStatus::DONE) {
                    $instance->update([
                        'attachment_final_id' => $instance->attachments()->latest()->value('id'),
                        'status' => ProposalStatus::DONE
                    ]);
                }
            });
        });
    }
}
