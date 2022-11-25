<?php

namespace App\Providers;

use App\Domain\Common\Models\Attachment;
use App\Domain\MasterData\Models\Beneficiary;
use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\MasterData\Models\Headcount;
use App\Domain\MasterData\Models\Location;
use App\Domain\MasterData\Models\Sector;
use App\Domain\MasterData\Models\Stakeholder;
use App\Domain\MasterData\Models\SupportDocument;
use App\Domain\MasterData\Models\TemplateForm;
use App\Domain\Monitoring\Models\ProgramMonitoring;
use App\Domain\Notification\Models\NotificationSetting;
use App\Domain\Notification\Models\Reminder;
use App\Domain\Proposal\Models\Assessment;
use App\Domain\Proposal\Models\Bast;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\Fpkk;
use App\Domain\Proposal\Models\Fsa;
use App\Domain\Proposal\Models\Proposal;
use App\Domain\Proposal\Models\Survey;
use App\Domain\Transaction\Models\LegalReview;
use App\Domain\Transaction\Models\LegalReviewSubmission;
use App\Domain\Transaction\Models\Pks;
use App\Domain\Transaction\Models\Spm;
use App\Domain\Whatsapp\Models\WhatsappTemplate;
use App\Observers\Common\AttachmentObserver;
use App\Observers\MasterData\BeneficiaryDocumentObserver;
use App\Observers\MasterData\BeneficiaryObserver;
use App\Observers\MasterData\HeadcountObserver;
use App\Observers\MasterData\LocationObserver;
use App\Observers\MasterData\SectorObserver;
use App\Observers\MasterData\StakeholderObserver;
use App\Observers\MasterData\SupportDocumentObserver;
use App\Observers\MasterData\TemplateFormObserver;
use App\Observers\Monitoring\ProgramMonitoringObserver;
use App\Observers\Notification\NotificationSettingObserver;
use App\Observers\Notification\ReminderObserver;
use App\Observers\Notification\WhatsappTemplateObserver;
use App\Observers\Proposal\AssessmentObserver;
use App\Observers\Proposal\BastObserver;
use App\Observers\Proposal\DistributionMemoObserver;
use App\Observers\Proposal\FpkkObserver;
use App\Observers\Proposal\FsaObserver;
use App\Observers\Proposal\ProposalObserver;
use App\Observers\Proposal\SurveyObserver;
use App\Observers\Transaction\LegalReviewObserver;
use App\Observers\Transaction\LegalReviewSubmissionObserver;
use App\Observers\Transaction\PksObserver;
use App\Observers\Transaction\SpmObserver;
use Illuminate\Support\ServiceProvider;

class ObserverServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     *
     * @return void
     */
    public function register()
    {
        //
    }

    /**
     * Bootstrap services.
     *
     * @return void
     */
    public function boot()
    {
        Location::observe(LocationObserver::class);
        Sector::observe(SectorObserver::class);
        TemplateForm::observe(TemplateFormObserver::class);
        Attachment::observe(AttachmentObserver::class);
        SupportDocument::observe(SupportDocumentObserver::class);
        Beneficiary::observe(BeneficiaryObserver::class);
        BeneficiaryDocument::observe(BeneficiaryDocumentObserver::class);
        Proposal::observe(ProposalObserver::class);
        Fsa::observe(FsaObserver::class);
        Survey::observe(SurveyObserver::class);
        DistributionMemo::observe(DistributionMemoObserver::class);
        Assessment::observe(AssessmentObserver::class);
        Stakeholder::observe(StakeholderObserver::class);
        Pks::observe(PksObserver::class);
        LegalReviewSubmission::observe(LegalReviewSubmissionObserver::class);
        Fpkk::observe(FpkkObserver::class);
        Bast::observe(BastObserver::class);
        Headcount::observe(HeadcountObserver::class);
        LegalReview::observe(LegalReviewObserver::class);
        ProgramMonitoring::observe(ProgramMonitoringObserver::class);
        Spm::observe(SpmObserver::class);
        Reminder::observe(ReminderObserver::class);
        NotificationSetting::observe(NotificationSettingObserver::class);
        WhatsappTemplate::observe(WhatsappTemplateObserver::class);
    }
}
