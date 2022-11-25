<?php

namespace App\Domain\Dashboard\Services;

use Carbon\Carbon;

class DateFilterService
{
    public const Q1 = 'Q1';
    public const Q2 = 'Q2';
    public const Q3 = 'Q3';
    public const Q4 = 'Q4';
    public const MIN_YEAR = 1900;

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
     * @param int|null $year The specific year. If `null` or invalid year is given, the current year will be used.
     * @param string|null $subPeriod The specific sub-period. If invalid sub-period is given, the current sub-period will be used.
     * @return void
     */
    public function __construct(int $year = null, string $subPeriod = null)
    {
        $this->carbon = Carbon::now();

        $this->setYear($year);
        $this->setSubPeriod($subPeriod);
    }

    /**
     * Set the specific year to filter.
     * The minimum year is equals to `DateFilterService::MIN_YEAR`.
     *
     * @param int|null $year The year.
     * @return $this
     */
    public function setYear(int $year = null): self
    {
        // Validate the year
        if (empty($year) || $year < self::MIN_YEAR) {
            $year = $this->carbon->year;
        }

        $this->year = $year;
        return $this;
    }

    /**
     * Get the year filter.
     *
     * @return int
     */
    public function getYear(): int
    {
        return $this->year;
    }

    /**
     * Set the specific sub-period to filter.
     * If invalid sub-period is given, the current sub-period will be used.
     *
     * @param string|null $subPeriod The sub-period. Can be `'Q1'`, `'Q2'`, `'Q3'`, `'Q4'`, or `null`.
     * @return $this
     */
    public function setSubPeriod(string $subPeriod = null): self
    {
        // Validate the sub-period if it's not null.
        if (isset($subPeriod) && !in_array($subPeriod, [self::Q1, self::Q2, self::Q3, self::Q4])) {
            $subPeriod = $this->findSubPeriod();
        }

        $this->subPeriod = $subPeriod;
        return $this;
    }

    /**
     * Get the sub-period filter.
     *
     * @return string|null Can be `'Q1'`, `'Q2'`, `'Q3'`, `'Q4'`, or `null`.
     */
    public function getSubPeriod(): ?string
    {
        return $this->subPeriod;
    }

    /**
     * Find the sub-period based on the current date.
     *
     * @return string|null Can be `'Q1'`, `'Q2'`, `'Q3'`, `'Q4'`, or `null`.
     */
    public function findSubPeriod(): ?string
    {
        $month = $this->carbon->month;

        if ($month >= Carbon::JANUARY && $month <= Carbon::MARCH) {
            return self::Q1;
        } elseif ($month >= Carbon::APRIL && $month <= Carbon::JUNE) {
            return self::Q2;
        } elseif ($month >= Carbon::JULY && $month <= Carbon::SEPTEMBER) {
            return self::Q3;
        } else {
            return self::Q4;
        }
    }

    /**
     * Get date range based on the filter passed.
     *
     * @return Carbon[] The first item is the start date and the second item is the end date.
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

    /**
     * Get all sub-periods.
     *
     * @return string[] An array of sub-periods.
     */
    public static function getSubPeriods(): array
    {
        return [self::Q1, self::Q2, self::Q3, self::Q4];
    }
}
