<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Models\Fsa;
use App\Shareds\BaseService;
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
        'activities',
    ];

    public function __construct(private readonly Fsa $fsa)
    {
        parent::__construct($fsa);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attrFsa
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrFsa, array $attrAttchment): void
    {
        DB::transaction(function () use ($attrFsa, $attrAttchment) {
            $this->fsa->fill($attrFsa)->saveOrFail();
            $this->fsa->attachments()->create($attrAttchment);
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
}
