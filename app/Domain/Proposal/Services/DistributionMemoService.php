<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use App\Events\ApprovalEvent;
use App\Domain\IAM\Enums\RoleList;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Notification\Enums\TriggerModuleName;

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
     * @return DistributionMemo
     */
    public function createWithAttachment(array $attrDistributionMemo, array $attrAttachments): DistributionMemo
    {
        return DB::transaction(function () use ($attrDistributionMemo, $attrAttachments) {
            $this->distributionMemo->fill($attrDistributionMemo);
            $this->distributionMemo->saveOrFail();
            $this->distributionMemo->attachments()->create($attrAttachments);

            if ($attrDistributionMemo['status'] == ProposalStatus::APPROVAL) {
                event(
                    new ApprovalEvent(
                        $this->distributionMemo,
                        RoleList::TJSL_COORDINATOR,
                        TriggerModuleName::APPROVAL
                    )
                );
            }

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

            if ($attrDistributionMemo['status'] == ProposalStatus::APPROVAL) {
                event(
                    new ApprovalEvent(
                        $distributionMemo,
                        RoleList::TJSL_COORDINATOR,
                        TriggerModuleName::APPROVAL
                    )
                );
            }

            return $this->distributionMemo;
        });
    }

    /**
     * Fungsi ini untuk mengubah status approval menjadi approved
     *
     * @param int $id
     * @return void
     * @throws \Throwable
     */
    public function approved(int $id): void
    {
        DB::transaction(function () use ($id) {
            $distributionMemo = $this->distributionMemo->findOrFail($id);

            $distributionMemo->update(['status' => ProposalStatus::UPLOAD_FINAL]);

            $distributionMemo->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            event(
                new ApprovalEvent(
                    $distributionMemo,
                    RoleList::TJSL_COORDINATOR,
                    TriggerModuleName::APPROVED_REJECTED
                )
            );

            return $distributionMemo;
        });
    }

    /**
     * Fungsi ini untuk mengirim feedback memo penyaluran
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function feedback(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $distributionMemo = $this->distributionMemo->findOrFail($id);

            $distributionMemo->update(['status' => ProposalStatus::FEEDBACK]);

            $distributionMemo->approvals()->update([
                'state' => ApprovalState::FEEDBACK,
                'notes' => $attributes['notes'],
                'approved_by' => Auth::id(),
            ]);

            event(
                new ApprovalEvent(
                    $distributionMemo,
                    RoleList::TJSL_COORDINATOR,
                    TriggerModuleName::FEEDBACK_REVISION
                )
            );

            return $distributionMemo;
        });
    }

    /**
     * Fungsi ini untuk menjalankan update final upload
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function finalUpload(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $distributionMemo = $this->distributionMemo->findOrFail($id);

            if (!empty($attributes['upload_file'])) {
                $distributionMemo->attachments()->create($attributes);
            }

            $distributionMemo->update([
                'attachment_final_id' => $distributionMemo->attachments()->latest()->value('id'),
                'status' => ProposalStatus::DONE
            ]);

            return $distributionMemo;
        });
    }

    /**
     * Fungsi ini untuk menyimpan data memo penyaluran dan attachments with condition skip approval
     *
     * @param array $attrdistributionMemo
     * @param array $attrAttachments
     * @return DistributionMemo
     */
    public function createWithSkipApproval(array $attrDistributionMemo, array $attrAttachments): DistributionMemo
    {
        return DB::transaction(function () use ($attrDistributionMemo, $attrAttachments) {
            return tap($this->distributionMemo->newModelInstance($attrDistributionMemo), function (DistributionMemo $instance) use ($attrAttachments) {
                $instance->save();
                $instance->attachments()->create($attrAttachments);
            });
        });
    }
}
