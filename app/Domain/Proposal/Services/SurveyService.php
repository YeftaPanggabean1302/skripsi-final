<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Models\Survey;
use App\Shareds\BaseService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class SurveyService extends BaseService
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

    public function __construct(private readonly Survey $survey)
    {
        parent::__construct($survey);
    }

    /**
     * Create new data with attachment
     *
     * @param array $attrSurveys
     * @param array $attrAttchment
     * @return Survey
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrSurveys, array $attrAttchment): Survey
    {
        return DB::transaction(function () use ($attrSurveys, $attrAttchment) {
            return tap($this->survey->newModelInstance($attrSurveys), function ($instance) use ($attrAttchment) {
                $instance->save();
                $instance->attachments()->create($attrAttchment);
            });
        });
    }

    /**
     * Update data with attachment
     *
     * @param Survey $survey
     * @param array $attrSurveys
     * @param array $attrAttchment
     * @return void
     * @throws \Throwable
     */
    public function updateWithAttachment(Survey $survey, array $attrSurveys, array $attrAttchment): void
    {
        DB::transaction(function () use ($survey, $attrSurveys, $attrAttchment) {
            $survey->fill($attrSurveys)->updateOrFail();

            if (count($attrAttchment) > 0) {
                $survey->attachments()->create($attrAttchment);
            }
        });
    }

    /**
     * Fungsi ini untuk mencari data berdasarkan proposal_id
     *
     * @param int $proposal_id
     * @return Model|Builder|Survey
     */
    public function findByProposalId(int $proposal_id): Model|Builder|Survey
    {
        return $this->survey->where('proposal_id', $proposal_id)->firstOrFail();
    }
}
