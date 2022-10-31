<?php

namespace App\Domain\Dashboard\Services;

use Error;
use Carbon\Carbon;

class DateFilterService
{
    public const Q1 = 'Q1';
    public const Q2 = 'Q2';
    public const Q3 = 'Q3';
    public const Q4 = 'Q4';

    /**
     * Carbon instance for the current date and time.
     *
     * @var Carbon
     */
    private readonly Carbon $carbon;

    /**
     * The specific year to filter.
     *
     * @var int
     */
    private int $year;

    /**
     * The specific sub-period to filter.
     *
     * @var string|null Can be `'Q1'`, `'Q2'`, `'Q3'`, `'Q4'`, or `null`.
     */
    private string|null $subPeriod;

    /**
     * Create new instance with specific filters.
     *
     * @param int|null $year The specific year. If `null`, the current year will be used.
     * @param int|null $subPeriod The specific sub-period.
     * @return void
     * @throws Error If there are invalid params.
     */
    public function __construct(int $year = null, string $subPeriod = null)
    {
        $this->carbon = Carbon::now();

        $this->setYear($year ?? $this->carbon->year);
        $this->setSubPeriod($subPeriod);
    }

    /**
     * Set the specific year to filter.
     *
     * @param int $year The year.
     * @return $this
     */
    public function setYear(int $year): self
    {
        $this->year = $year;
        return $this;
    }

    /**
     * Set the specific sub-period to filter.
     *
     * @param string|null $subPeriod The sub-period.
     * @return $this
     * @throws Error If the sub-period is invalid or the period is `null`.
     */
    public function setSubPeriod(string $subPeriod = null): self
    {
        $this->subPeriod = $subPeriod;
        return $this;
    }

    /**
     * Get date range based on the filter passed.
     *
     * @return Carbon[] The first string is the start date and the second is the end date.
     */
    public function getDateRange(): array
    {
        $subPeriod = $this->subPeriod;
        $startMonth = Carbon::JANUARY;
        $endMonth = Carbon::DECEMBER;

        switch ($subPeriod) {
            case self::Q4:
                $startMonth = Carbon::OCTOBER;
                break;
            case self::Q3:
                $startMonth = Carbon::JULY;
                $endMonth = Carbon::SEPTEMBER;
                break;
            case self::Q2:
                $startMonth = Carbon::APRIL;
                $endMonth = Carbon::JUNE;
                break;
            case self::Q1:
                $endMonth = Carbon::MARCH;
                break;
        }

        return [
            $this->carbon->create($this->year, $startMonth)->startOfMonth(),
            $this->carbon->create($this->year, $endMonth)->endOfMonth(),
        ];
    }
}
