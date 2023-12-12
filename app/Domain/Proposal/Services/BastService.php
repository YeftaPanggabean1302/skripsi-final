<?php

namespace App\Domain\Proposal\Services;

use App\Shareds\BaseService;
use App\Events\ApprovalEvent;
use Illuminate\Support\Facades\DB;
use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\Fpkk;
use Illuminate\Support\Facades\Auth;
use App\Domain\Transaction\Models\Pks;
use App\Domain\Approval\Enums\ApprovalState;
use App\Domain\IAM\Enums\RoleList;
use App\Domain\Notification\Enums\TriggerModuleName;
use App\Domain\Proposal\Enums\ProposalStatus;
use App\Domain\Proposal\Enums\FpkkBudgetThreshold;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class BastService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
        'approvals',
        'proposal',
        'bastAdditionalFiles',
    ];

    public function __construct(private readonly Bast $bast)
    {
        parent::__construct($bast);
    }

    /**
     * Fungsi ini untuk menyimpan data bast dan attachments
     *
     * @param array $attrBast
     * @param array $attrAttachments
     * @return Bast
     */
    public function createWithAttachment(array $attrBast, array $attrAttachments): Bast
    {
        return DB::transaction(function () use ($attrBast, $attrAttachments) {
            if(isset($attrBast['proposal_id']) && !empty($attrBast['proposal_id'])) {
                // get alokasi budget yang tersedia
                $allocatedBudget = Fpkk::where([
                    ['proposal_id', $attrBast['proposal_id']],
                    ['status', ProposalStatus::DONE],
                ])
                    ->latest()
                    ->first()->allocated_budget;

                // cek alokasi budget, jika lebih kecil dari 100 juta, maka update proposal di fpkk, jika tidak maka update proposal di pks
                if ($allocatedBudget < FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
                    updateProposalSelectability(
                        ['is_proposal_selectable' => false],
                        Fpkk::class,
                        $attrBast['proposal_id'],
                    );
                } else {
                    updateProposalSelectability(
                        ['is_proposal_selectable' => false],
                        Pks::class,
                        $attrBast['proposal_id'],
                    );
                }
            }

            // create bast
            $this->bast->fill($attrBast);
            $this->bast->saveOrFail();

            // create attachments
            if(!empty($attrAttachments['upload_file'])) {
                $this->bast->attachments()->create($attrAttachments);
            }

            // create additional files
            if (isset($attrBast['status']) && $attrBast['status'] === ProposalStatus::PROCESS) {
                event(new ApprovalEvent(
                    $this->bast,
                    RoleList::TJSL_COORDINATOR,
                    TriggerModuleName::APPROVAL
                ));
            }

            return $this->bast;
        });
    }

    /**
     * Fungsi ini untuk memperbaharui data bast dan tetap menambah data attachments
     *
     * @param Bast $bast
     * @param array $attrBast
     * @param array $attrAttachments
     * @return void
     */
    public function updateWithAttachment(Bast $bast, array $attrBast, array $attrAttachments, string $status): void
    {
        DB::transaction(function () use ($bast, $attrBast, $attrAttachments, $status) {
            $oldBast = $bast->replicate();
            if ($bast->status === ProposalStatus::DONE) {
                $bast->update(collect($attrBast)->except('status', 'proposal_id')->toArray());
            } else {
                $bast->update($attrBast);
            }

            // check attribute proposal_id, jika berbeda maka update proposal yang lama dan yang baru
            if(isset($attrBast['proposal_id']) && !empty($attrBast['proposal_id'])) {
                if ($oldBast->proposal_id != $attrBast['proposal_id']) {
                    // get old alokasi budget yang tersedia
                    $oldAllocatedBudget = Fpkk::where([
                        ['proposal_id', $oldBast->proposal_id],
                        ['status', ProposalStatus::DONE],
                    ])
                        ->latest()
                        ->first()->allocated_budget;

                    // cek alokasi budget, jika lebih kecil dari 100 juta, maka update proposal di fpkk, jika tidak maka update proposal di pks
                    if ($oldAllocatedBudget < FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
                        updateProposalSelectability(
                            ['is_proposal_selectable' => true],
                            Fpkk::class,
                            $oldBast->proposal_id,
                        );
                    } else {
                        updateProposalSelectability(
                            ['is_proposal_selectable' => true],
                            Pks::class,
                            $oldBast->proposal_id,
                        );
                    }

                    // get new alokasi budget yang tersedia
                    $allocatedBudget = Fpkk::where([
                        ['proposal_id', $attrBast['proposal_id']],
                        ['status', ProposalStatus::DONE],
                    ])
                        ->latest()
                        ->first()->allocated_budget;

                    // cek alokasi budget, jika lebih kecil dari 100 juta, maka update proposal di fpkk, jika tidak maka update proposal di pks
                    if ($allocatedBudget < FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
                        updateProposalSelectability(
                            ['is_proposal_selectable' => false],
                            Fpkk::class,
                            $attrBast['proposal_id'],
                        );
                    } else {
                        updateProposalSelectability(
                            ['is_proposal_selectable' => false],
                            Pks::class,
                            $attrBast['proposal_id'],
                        );
                    }
                }
            }

            // update attachments
            if(!empty($attrAttachments['upload_file'])) {
                $bast->attachments()->updateOrCreate($attrAttachments);
            }

            // update approval
            if ($status == ProposalStatus::PROCESS) {
                if ($bast->status == ProposalStatus::FEEDBACK) {
                    $bast->update([
                        'status' => ProposalStatus::APPROVAL,
                    ]);
                    $bast->approvals()->update([
                        'note' => null,
                        'state' => ApprovalState::PENDING,
                        'approved_by' => Auth::id(),
                    ]);
                }
            }

            // if status is process, then send approval event
            if (isset($attrBast['status']) && $attrBast['status'] === ProposalStatus::PROCESS) {
                event(new ApprovalEvent(
                    $bast,
                    RoleList::TJSL_COORDINATOR,
                    TriggerModuleName::APPROVAL
                ));
            }

            return $bast;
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
            $bast = $this->bast->findOrFail($id);

            $bast->update(['status' => ProposalStatus::UPLOAD_FINAL]);

            $bast->approvals()->update([
                'state' => ApprovalState::APPROVED,
                'approved_by' => Auth::id(),
            ]);

            event(new ApprovalEvent(
                $bast,
                RoleList::TJSL_STAFF,
                TriggerModuleName::APPROVED_REJECTED
            ));

            return $bast;
        });
    }

    /**
     * Fungsi ini untuk mengirim feedback bast
     *
     * @param int $id
     * @param array $attributes
     * @return void
     * @throws \Throwable
     */
    public function feedback(int $id, array $attributes): void
    {
        DB::transaction(function () use ($id, $attributes) {
            $bast = $this->bast->findOrFail($id);

            $bast->update(['status' => ProposalStatus::FEEDBACK]);

            $bast->approvals()->update([
                'notes' => $attributes['notes'],
                'approved_by' => Auth::id(),
            ]);

            event(new ApprovalEvent(
                $bast,
                RoleList::TJSL_STAFF,
                TriggerModuleName::FEEDBACK_REVISION
            ));

            return $bast;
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
            $bast = $this->bast->findOrFail($id);

            foreach ($attributes as $key => $value) {
                if ($key === 'upload_file' && !empty($value)) {
                    $bast->attachments()->create(collect($attributes)->only('upload_file')->toArray());
                }

                if ($key !== 'upload_file' && !empty($value)) {
                    $relation = 'attachment' . ucfirst(Str::plural($key));
                    $bast->bastAdditionalFiles()->create(['bast_id' => $bast->id])->{$relation}()->create(['upload_file' => $attributes[$key]]);
                }
            }

            $bast->update(['status' => ProposalStatus::DONE]);
            $bast->update([
                'attachment_final_id' => $bast->attachments()->latest()->value('id'),
            ]);
        });
    }

    /**
     * Fungsi ini untuk menyimpan data bast dengan kondisi skip approval
     *
     * @param array $attrBast
     * @param array $attrAttachments
     * @return Bast
     */
    public function createWithSkipApproval(array $attrBast, array $attrAttachments): Bast
    {
        return DB::transaction(function () use ($attrBast, $attrAttachments) {
            // get alokasi budget yang tersedia
            if(isset($attrBast['proposal_id']) && !empty($attrBast['proposal_id'])) {
                $allocatedBudget = Fpkk::where([
                    ['proposal_id', $attrBast['proposal_id']],
                    ['status', ProposalStatus::DONE],
                ])
                    ->orderBy('id', 'desc')
                    ->first()
                    ->allocated_budget;

                // cek alokasi budget, jika lebih kecil dari 100 juta, maka update proposal di fpkk, jika tidak maka update proposal di pks
                if ($allocatedBudget < FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
                    updateProposalSelectability(
                        ['is_proposal_selectable' => false],
                        Fpkk::class,
                        $attrBast['proposal_id'],
                    );
                } else {
                    updateProposalSelectability(
                        ['is_proposal_selectable' => false],
                        Pks::class,
                        $attrBast['proposal_id'],
                    );
                }
            }

            // create bast
            $bast = $this->bast->create($attrBast);

            // create attachments dan additional files
            if(!empty($attrAttachments)) {
                foreach ($attrAttachments as $key => $value) {
                    if ($key === 'upload_file' && !empty($value)) {
                        $bast->attachments()->create([$key => $value]);
                    }

                    if ($key !== 'upload_file' && !empty($value)) {
                        $relation = 'attachment' . ucfirst(Str::plural($key));
                        $bast->bastAdditionalFiles()->create(['bast_id' => $bast->id])->{$relation}()->create(['upload_file' => $attrAttachments[$key]]);
                    }
                }
            }

            return $bast;
        });
    }

    /**
     * Fungsi ini untuk memperbaharui data bast dan tetap menambah data attachments dengan kondisi skip approval
     *
     * @param Bast $bast
     * @param array $attrBast
     * @param array $attrAttachments
     * @return void
     */
    public function updateWithSkipApproval(Bast $bast, array $attrBast, array $attrAttachments, bool $isAutosave = false): void
    {
        DB::transaction(function () use ($bast, $attrBast, $attrAttachments, $isAutosave) {
            requestLogTransaction('bast-update', $attrBast, $bast->toArray());
                    
            activity()->disableLogging();

            $oldBast = $bast->replicate();
            $bast->update($attrBast);

            // cek alokasi budget, jika lebih kecil dari 100 juta, maka update proposal di fpkk, jika tidak maka update proposal di pks
            if(isset($attrBast['proposal_id']) && !empty($attrBast['proposal_id'])) {
                if ($oldBast->proposal_id != $attrBast['proposal_id']) {
                    if(!empty($oldBast->proposal_id)) {
                        // get old alokasi budget yang tersedia
                        $oldAllocatedBudget = Fpkk::where([
                            ['proposal_id', $oldBast->proposal_id],
                            ['status', ProposalStatus::DONE],
                        ])
                            ->orderBy('id', 'desc')
                            ->first()
                            ->allocated_budget;

                        // cek alokasi budget, jika lebih kecil dari 100 juta, maka update proposal di fpkk, jika tidak maka update proposal di pks
                        if ($oldAllocatedBudget < FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
                            updateProposalSelectability(
                                ['is_proposal_selectable' => true],
                                Fpkk::class,
                                $oldBast->proposal_id,
                            );
                        } else {
                            updateProposalSelectability(
                                ['is_proposal_selectable' => true],
                                Pks::class,
                                $oldBast->proposal_id,
                            );
                        }
                    }

                    // get new alokasi budget yang tersedia
                    $allocatedBudget = Fpkk::where([
                        ['proposal_id', $attrBast['proposal_id']],
                        ['status', ProposalStatus::DONE],
                    ])
                        ->orderBy('id', 'desc')
                        ->first()
                        ->allocated_budget;

                    // cek alokasi budget, jika lebih kecil dari 100 juta, maka update proposal di fpkk, jika tidak maka update proposal di pks
                    if ($allocatedBudget < FpkkBudgetThreshold::ONE_HUNDRED_MILLION) {
                        updateProposalSelectability(
                            ['is_proposal_selectable' => false],
                            Fpkk::class,
                            $attrBast['proposal_id'],
                        );
                    } else {
                        updateProposalSelectability(
                            ['is_proposal_selectable' => false],
                            Pks::class,
                            $attrBast['proposal_id'],
                        );
                    }
                }
            }

            // update attachments dan additional files
            if(!empty($attrAttachments)) {
                foreach ($attrAttachments as $key => $value) {
                    if ($key === 'upload_file' && !empty($value)) {
                        Log::debug('upload_file', [$key, $value]);
                        $bast->attachments()->updateOrCreate([$key => $value]);
                    }

                    if ($key !== 'upload_file' && !empty($value)) {
                        $relation = 'attachment' . ucfirst(Str::plural($key));
                        $checkAttachmentExist = $bast->bastAdditionalFiles()->first()?->{$relation}()?->first();
                        if(!$checkAttachmentExist) {
                            $bast->bastAdditionalFiles()->create(['bast_id' => $bast->id])->{$relation}()->create(['upload_file' => $attrAttachments[$key]]);
                        } else {
                            $bast->bastAdditionalFiles()
                                ->get()
                                ->map(fn ($item) => $item->{$relation}()->update(['upload_file' => $attrAttachments[$key]]));
                        }
                    }
                }
            }

            if(!$isAutosave) {
                activity()->enableLogging();
                activityLogCustom(true, $bast, 'Mengubah data BAST', 'updated');
            }

            return $bast;
        });
    }
}
