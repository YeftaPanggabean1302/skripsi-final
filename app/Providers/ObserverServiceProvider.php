<?php

namespace App\Providers;

use App\Domain\Common\Models\Attachment;
use App\Domain\MasterData\Models\Location;
use App\Domain\MasterData\Models\TemplateForm;
use App\Observers\Common\AttachmentObserver;
use App\Observers\MasterData\LocationObserver;
use App\Observers\MasterData\TemplateFormObserver;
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
        TemplateForm::observe(TemplateFormObserver::class);
        Attachment::observe(AttachmentObserver::class);
    }
}
