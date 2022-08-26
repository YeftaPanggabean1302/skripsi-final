<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Domain\Common\Models\Attachment;
use App\Domain\MasterData\Models\Location;
use App\Observers\Common\AttachmentObserver;
use App\Domain\MasterData\Models\Beneficiary;
use App\Domain\MasterData\Models\TemplateForm;
use App\Observers\MasterData\LocationObserver;
use App\Domain\MasterData\Models\SupportDocument;
use App\Observers\MasterData\BeneficiaryObserver;
use App\Observers\MasterData\TemplateFormObserver;
use App\Domain\MasterData\Models\BeneficiaryDocument;
use App\Domain\Proposal\Models\DistributionMemo;
use App\Domain\Proposal\Models\ProposalDistributionMemo;
use App\Observers\MasterData\SupportDocumentObserver;
use App\Observers\MasterData\BeneficiaryDocumentObserver;
use App\Observers\Proposal\DistributionMemoObserver;
use App\Observers\Proposal\ProposalDistributionMemoObserver;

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
        TemplateForm::observe(TemplateFormObserver::class);
        Attachment::observe(AttachmentObserver::class);
        SupportDocument::observe(SupportDocumentObserver::class);
        Beneficiary::observe(BeneficiaryObserver::class);
        BeneficiaryDocument::observe(BeneficiaryDocumentObserver::class);
        DistributionMemo::observe(DistributionMemoObserver::class);
        ProposalDistributionMemo::observe(ProposalDistributionMemoObserver::class);
    }
}
