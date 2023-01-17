<?php

namespace Database\Seeders;

use App\Domain\MasterData\Enums\TemplateFormNameType;
use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\MasterData\Models\TemplateForm;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\BastAdditionalFile;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Survey;
use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Domain\Transaction\Models\Pks;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ResetData17012023Seeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     * @throws \Throwable
     */
    public function run(): void
    {
        DB::transaction(function () {
            DB::table('program_monitorings')->delete();
            DB::table('spms')->delete();
            DB::table('beneficiary_document_spm')->delete();
            DB::table('basts')->delete();
            DB::table('bast_additional_files')->delete();
            DB::table('legal_review_submission_pks_user')->delete();
            DB::table('beneficiary_document_pks')->delete();
            DB::table('pks')->delete();
            DB::table('legal_reviews')->delete();
            DB::table('legal_review_submissions')->delete();
            DB::table('fpkks')->delete();
            DB::table('headcount_transaction_logs')->delete();
            DB::table('proposal_distribution_memos')->delete();
            DB::table('distribution_memos')->delete();
            DB::table('assessments')->delete();
            DB::table('surveys')->delete();
            DB::table('fsas')->delete();
            DB::table('proposals')->delete();
            DB::table('reminder_logs')->delete();
            DB::table('reminders')->delete();
            DB::table('headcounts')->delete();
            DB::table('stakeholders')->delete();
            DB::table('beneficiary_documents')->delete();
            DB::table('beneficiaries')->delete();
            DB::table('support_documents')->delete();
            DB::table('sectors')->delete();

            DB::table('activity_log')->delete();
            DB::table('approvals')->delete();
            DB::table('phases')->delete();
            DB::table('failed_jobs')->delete();
            DB::table('jobs')->delete();
            DB::table('notifications')->delete();

            DB::table('attachments')->where('module_type', 'like', '%' . BastAdditionalFile::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . Bast::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . Pks::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . LegalReview::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . LegalReviewSubmission::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . Fpkk::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . DistributionMemo::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . Assessment::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . Survey::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . Fsa::class)->delete();
            DB::table('attachments')->where('module_type', 'like', '%' . BeneficiaryDocument::class)->delete();

            $templateNames = [
                TemplateFormNameType::FIELD_SURVEY,
                TemplateFormNameType::SPM_PUM,
                TemplateFormNameType::MEMO_REQUEST_LEGAL_REVIEW,
                TemplateFormNameType::PROGRAM_MONITORING_EVALUATION,
                TemplateFormNameType::VERBAL_SHEET,
                TemplateFormNameType::LEGAL_REVIEW,
                TemplateFormNameType::PKS,
            ];

            foreach ($templateNames as $templateName) {
                $dataTemplate = DB::table('template_forms')->where('name', $templateName)->first();
                if ($dataTemplate) {
                    DB::table('attachments')->where('module_type', TemplateForm::class)
                        ->where('module_id', $dataTemplate->id)
                        ->delete();
                    DB::table('template_forms')->where('name', $templateName)->delete();
                }
            }
        });
    }
}
