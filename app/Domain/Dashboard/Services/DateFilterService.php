<?php

namespace App\Domain\Dashboard\Services;

use Error;
use Illuminate\Support\Carbon;

class DateFilterService
{
    public const SEMESTER = 'Semester';
    public const QUARTERLY = 'Triwulan';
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
     * The specific period to filter.
     *
     * @var string|null Can be `'Semester'`, `'Triwulan'`, or `null`.
     */
    private string|null $period;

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
     * @param int|null $period The specific period.
     * @param int|null $subPeriod The specific sub-period.
     * @return void
     * @throws Error If there are invalid params.
     */
    public function __construct(int $year = null, string $period = null, string $subPeriod = null)
    {
        $this->carbon = Carbon::now();

        $this->setYear($year ?? $this->carbon->year);
        $this->setPeriod($period);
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
     * Get the filter year.
     *
     * @return int The year.
     */
    public function getYear(): int
    {
        return $this->year;
    }

    /**
     * Set the specific period to filter.
     * The period will be `null` by default.
     *
     * @param string|null $period The period.
     * @return $this
     * @throws Error If the period is invalid.
     */
    public function setPeriod(string $period = null): self
    {
        if ($period) {
            if (!in_array($period, [self::SEMESTER, self::QUARTERLY])) {
                throw new Error('Invalid period');
            }
        }

        $this->period = $period ?? null;
        return $this;
    }

    /**
     * Get the filter period.
     *
     * @return string|null The period.
     */
    public function getPeriod(): string|null
    {
        return $this->period;
    }

    /**
     * Set the specific sub-period to filter.
     * The sub-period will be `null` if the period is `null`.
     * If the period is exists, the sub-period will be set based on the current date.
     *
     * @param string|null $subPeriod The sub-period.
     * @return $this
     * @throws Error If the sub-period is invalid or the period is `null`.
     */
    public function setSubPeriod(string $subPeriod = null): self
    {
        // Validate the sub-period if exists.
        if ($subPeriod) {
            if ($this->period === null) {
                throw new Error('Sub-period cannot be set if the period is null');
            }

            $validSubPeriodForSemester = [self::Q1, self::Q2];
            $validSubPeriodForQuarterly = [self::Q1, self::Q2, self::Q3, self::Q4];

            if (
                ($this->period === self::SEMESTER && !in_array($subPeriod, $validSubPeriodForSemester))
                || ($this->period === self::QUARTERLY && !in_array($subPeriod, $validSubPeriodForQuarterly))
            ) {
                throw new Error('Invalid sub-period for ' . $this->period);
            }
        }

        $this->subPeriod = $subPeriod ?? $this->findSubPeriod();
        return $this;
    }

    /**
     * Find sub-period based on the current date and the period.
     *
     * @return string|null The sub-period.
     */
    private function findSubPeriod(): string|null
    {
        if ($this->period === null) {
            return null;
        }

        // Find the sub-period by the current date.
        $firstApril = $this->carbon->create($this->year, Carbon::APRIL)->startOfMonth();
        $firstJuly = $this->carbon->create($this->year, Carbon::JULY)->startOfMonth();
        $firstOctober = $this->carbon->create($this->year, Carbon::OCTOBER)->startOfMonth();

        if ($this->period === self::SEMESTER) {
            return $this->carbon->isBefore($firstJuly) ? self::Q1 : self::Q2;
        }

        if ($this->carbon->isBefore($firstApril)) {
            return self::Q1;
        }

        if ($this->carbon->isBefore($firstJuly)) {
            return self::Q2;
        }

        if ($this->carbon->isBefore($firstOctober)) {
            return self::Q3;
        }

        return self::Q4;
    }

    /**
     * Get sub period.
     *
     * @return string|null The sub-period.
     */
    public function getSubPeriod(): string|null
    {
        return $this->subPeriod;
    }

    /**
     * Get date range based on the filter passed.
     *
     * @return string[] The first string is the start date and the second is the end date.
     */
    public function getDateRange(): array
    {
        $subPeriod = $this->subPeriod ?? $this->findSubPeriod();
        $startMonth = Carbon::JANUARY;

        if ($this->period === self::SEMESTER && $subPeriod === self::Q2) {
            $startMonth = Carbon::JULY;
        }

        if ($this->period === self::QUARTERLY) {
            switch ($subPeriod) {
                case self::Q4:
                    $startMonth = Carbon::OCTOBER;
                    break;
                case self::Q3:
                    $startMonth = Carbon::JULY;
                    break;
                case self::Q2:
                    $startMonth = Carbon::APRIL;
                    break;
            }
        }

        $endMonth = Carbon::DECEMBER;

        if ($this->period) {
            $endMonth = $this->period === self::SEMESTER ? $startMonth + 5 : $startMonth + 2;
        }

        return [
            $this->carbon->create($this->year, $startMonth)->startOfMonth()->toDateTimeString(),
            $this->carbon->create($this->year, $endMonth)->endOfMonth()->toDateTimeString(),
        ];
    }
}
