<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Models\Fsa;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class FsaService extends BaseService
{
    /**
     * Daftarkan relasi dari entity yang ingin digunakan
     *
     * @var array
     */
    protected $with = [
        'attachments',
        'proposal',
        'approvals',
        'activities',
    ];

    public function __construct(public readonly Fsa $fsa)
    {
        parent::__construct($fsa);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attrFsa
     * @param array $attrAttchment
     * @return Fsa
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrFsa, array $attrAttchment): Fsa
    {
        return DB::transaction(function () use ($attrFsa, $attrAttchment) {
            return tap($this->fsa->newModelInstance($attrFsa), function ($instance) use ($attrAttchment) {
                $instance->save();
                $instance->attachments()->create($attrAttchment);
            });
        });
    }

    /**
     * Update data with attachment
     *
     * @param Fsa $fsa
     * @param array $attrFsa
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Fsa $fsa, array $attrFsa, array $attrAttchment): void
    {
        DB::transaction(function () use ($fsa, $attrFsa, $attrAttchment) {
            $fsa->fill($attrFsa)->updateOrFail();

            if (count($attrAttchment) > 0) {
                $fsa->attachments()->create($attrAttchment);
            }
        });
    }

    /**
     * Fungsi ini untuk mencari data berdasarkan proposal_id
     *
     * @param int $proposal_id
     * @return Model|Builder|Fsa
     */
    public function findByProposalId(int $proposal_id): Model|Builder|Fsa
    {
        return $this->fsa->where('proposal_id', $proposal_id)->firstOrFail();
    }
}
