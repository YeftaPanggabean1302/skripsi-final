<?php

namespace App\Observers\MasterData;

use App\Domain\MasterData\Models\TemplateForm;
use Illuminate\Support\Facades\Auth;

class TemplateFormObserver
{
    /**
     * Handle the eloquent "creating" event.
     *
     * @param TemplateForm $templateForm
     * @return void
     */
    public function creating(TemplateForm $templateForm): void
    {
        $templateForm->created_by = Auth::id();
        $templateForm->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "updating" event.
     *
     * @param TemplateForm $templateForm
     * @return void
     */
    public function updating(TemplateForm $templateForm): void
    {
        $templateForm->updated_by = Auth::id();
    }

    /**
     * Handle the eloquent "deleting" event.
     *
     * @param TemplateForm $templateForm
     * @return void
     */
    public function deleting(TemplateForm $templateForm): void
    {
        $templateForm->deleted_by = Auth::id();
    }
}
