<?php

namespace App\Domain\Notification\Enums;

use App\Domain\IAM\Enums\RoleList;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Survey;
use App\Domain\Transaction\Enums\LegalReviewRolePhase;
use App\Domain\Transaction\Enums\LegalReviewSubmissionRolePhase;
use App\Domain\Transaction\Enums\PksRolePhase;
use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Domain\Transaction\Models\Pks;
use App\Domain\Transaction\Models\Spm;
use BenSampo\Enum\Enum;

class ReminderName extends Enum
{
    public const PENYELESAIAN_FSA = 'Penyelesaian FSA';
    public const PENYELESAIAN_SURVEY_LAPANGAN = 'Penyelesaian Survey Lapangan';
    public const PENYELESAIAN_ASSESSMENT = 'Penyelesaian Assessment';
    public const PENYELESAIAN_MEMO_PENYALURAN = 'Penyelesaian Memo Penyaluran';
    public const PENYELESAIAN_FPKK = 'Penyelesaian FPKK';
    public const PENYELESAIAN_MEMO_PERMINTAAN_LEGAL_REVIEW = 'Penyelesaian Memo Permintaan Legal Review';
    public const PENYELESAIAN_LEGAL_REVIEW = 'Penyelesaian Legal Review';
    public const PENYELESAIAN_PKS = 'Penyelesaian PKS';
    public const PENYELESAIAN_BAST = 'Penyelesaian BAST';
    public const PENYELESAIAN_SPM_PUM = 'Penyelesaian SPM/PUM';

    /**
     * Get the list of module name that can be accessed by the given role.
     *
     * @param string|null $module
     * @return array
     */
    public static function getRolesByModule(?string $module): array
    {
        $roles = [];

        switch ($module) {
            case self::PENYELESAIAN_FSA || self::PENYELESAIAN_SURVEY_LAPANGAN:
                $roles[] = RoleList::TJSL_COORDINATOR;
                break;
            case self::PENYELESAIAN_ASSESSMENT:
                $roles = [
                    RoleList::TJSL_COORDINATOR,
                    RoleList::TJSL_FUNCTION_HEAD,
                ];
                break;
            case self::PENYELESAIAN_MEMO_PENYALURAN:
                $roles[] = RoleList::TJSL_COORDINATOR;
                break;
            case self::PENYELESAIAN_FPKK:
                $roles = [
                    RoleList::DAA_STAFF,
                    RoleList::DAA_DIVISION_HEAD,
                    RoleList::TJSL_COORDINATOR,
                    RoleList::TJSL_FUNCTION_HEAD,
                    RoleList::DSP_DIRECTOR,
                    RoleList::OPERATIONAL_DIRECTOR,
                    RoleList::OTHER_DIRECTOR,
                ];
                break;
            case self::PENYELESAIAN_MEMO_PERMINTAAN_LEGAL_REVIEW:
                $roles = LegalReviewSubmissionRolePhase::getValues();
                break;
            case self::PENYELESAIAN_LEGAL_REVIEW:
                $roles = LegalReviewRolePhase::getValues();
                break;
            case self::PENYELESAIAN_PKS:
                $roles = PksRolePhase::getValues();
                break;
            case self::PENYELESAIAN_BAST:
                $roles[] = RoleList::TJSL_FUNCTION_HEAD;
                break;
            case self::PENYELESAIAN_SPM_PUM:
                $roles = [
                    RoleList::TJSL_COORDINATOR,
                    RoleList::TJSL_FUNCTION_HEAD,
                    RoleList::DIRECTOR,
                ];
                break;
        }

        return $roles;
    }

    /**
     * Get module name by model.
     *
     * @param string $model
     * @return string
     */
    public static function getModuleNamePerModel(string $model): string
    {
        $module = null;

        switch ($model) {
            case Fsa::class:
                $module = self::PENYELESAIAN_FSA;
                break;
            case Survey::class:
                $module = self::PENYELESAIAN_SURVEY_LAPANGAN;
                break;
            case Assessment::class:
                $module = self::PENYELESAIAN_ASSESSMENT;
                break;
            case DistributionMemo::class:
                $module = self::PENYELESAIAN_MEMO_PENYALURAN;
                break;
            case Fpkk::class:
                $module = self::PENYELESAIAN_FPKK;
                break;
            case LegalReviewSubmission::class:
                $module = self::PENYELESAIAN_MEMO_PERMINTAAN_LEGAL_REVIEW;
                break;
            case LegalReview::class:
                $module = self::PENYELESAIAN_LEGAL_REVIEW;
                break;
            case Pks::class:
                $module = self::PENYELESAIAN_PKS;
                break;
            case Bast::class:
                $module = self::PENYELESAIAN_BAST;
                break;
            case Spm::class:
                $module = self::PENYELESAIAN_SPM_PUM;
                break;
        }

        return $module;
    }
}
