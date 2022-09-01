<?php

namespace App\Domain\Proposal\Services;

use App\Domain\Proposal\Models\Survey;
use App\Shareds\BaseService;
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
     * @return void
     * @throws \Throwable
     */
    public function createWithAttachment(array $attrSurveys, array $attrAttchment): void
    {
        DB::transaction(function () use ($attrSurveys, $attrAttchment) {
            $this->survey->fill($attrSurveys)->saveOrFail();
            $this->survey->attachments()->create($attrAttchment);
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
}
