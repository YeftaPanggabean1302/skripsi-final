<?php

namespace App\Domain\Notification\Enums;

use App\Domain\IAM\Enums\RoleList;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Survey;
use App\Domain\Transaction\Enums\LegalReviewRolePhase;
use App\Domain\Transaction\Enums\LegalReviewSubmissionRolePhase;
use App\Domain\Transaction\Enums\PksRolePhase;
use BenSampo\Enum\Enum;

class ModuleName extends Enum
{
    public const FSA = 'FSA';
    public const SURVEY = 'Survey';
    public const ASSESSMENT = 'Assessment';
    public const DISTRIBUTION_MEMO = 'Memo Penyaluran';
    public const FPKK = 'FPKK';
    public const LEGAL_REVIEW_SUBMISSION = 'Pengajuan Legal Review';
    public const LEGAL_REVIEW = 'Legal Review';
    public const PKS = 'PKS';
    public const BAST = 'BAST';
    public const SPM_PUM = 'SPM/PUM';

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
            case self::ASSESSMENT:
                $roles = [
                    RoleList::TJSL_COORDINATOR,
                    RoleList::TJSL_FUNCTION_HEAD,
                ];
                break;
            case self::FSA:
            case self::SURVEY:
            case self::DISTRIBUTION_MEMO:
                $roles[] = RoleList::TJSL_COORDINATOR;
                break;
            case self::FPKK:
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
            case self::LEGAL_REVIEW_SUBMISSION:
                $roles = LegalReviewSubmissionRolePhase::getValues();
                break;
            case self::LEGAL_REVIEW:
                $roles = LegalReviewRolePhase::getValues();
                break;
            case self::PKS:
                $roles = PksRolePhase::getValues();
                break;
            case self::BAST:
                $roles[] = RoleList::TJSL_FUNCTION_HEAD;
                break;
            case self::SPM_PUM:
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
     * Get the list of triiger name that can be accessed by the given module name.
     *
     * @param string|null $module
     * @return array
     */
    public static function getTriggerByModule(?string $module): array
    {
        $triggers = [
            TriggerModuleName::APPROVAL,
            TriggerModuleName::APPROVED_REJECTED,
            TriggerModuleName::FEEDBACK_REVISION,
        ];

        switch ($module) {
            case self::FSA:
            case self::SURVEY:
                $triggers = [
                    TriggerModuleName::APPROVAL,
                    TriggerModuleName::APPROVED_REJECTED,
                ];
                break;
            case self::LEGAL_REVIEW_SUBMISSION:
                $triggers = [
                    ...$triggers,
                    TriggerModuleName::SEND_TO_PIC_DH,
                ];
                break;
        }

        return $triggers;
    }

    /**
     * Get module name from data model.
     *
     * @param mixed $data
     * @return void
     */
    public static function getModuleByClassModel(mixed $data)
    {
        $module = null;

        if ($data instanceof Fsa) {
            $module = self::FSA;
        } elseif ($data instanceof Survey) {
            $module = self::SURVEY;
        } elseif ($data instanceof Assessment) {
            $module = self::ASSESSMENT;
        }

        return $module;
    }
}
