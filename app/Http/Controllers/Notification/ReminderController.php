<?php

namespace App\Http\Controllers\Notification;

use App\Domain\Notification\Applications\ReminderCrudApplication;
use App\Domain\Notification\Applications\ReminderIndexApplication;
use App\Domain\Notification\Enums\ReminderEvery;
use App\Domain\Notification\Enums\ReminderName;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Notification\Reminder\FormCreateRequest;
use App\Http\Requests\Notification\Reminder\FormUpdateRequest;
use App\Http\Resources\Notification\Reminder\DetailResource;
use App\Http\Resources\Notification\Reminder\EditResource;
use App\Http\Resources\Notification\Reminder\IndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;
use Inertia\Inertia;
use Inertia\Response;

class ReminderController extends Controller
{
    public function __construct(
        private readonly ReminderIndexApplication $reminderIndexApplication,
        private readonly ReminderCrudApplication $reminderCrudApplication,
    ) {
    }

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request)
    {
        $data = $this->reminderIndexApplication->fetch($request);

        return Inertia::render('Reminders/Index', [
            'data' => (new IndexCollection($data->items))->additional(['meta' => $data->meta]),
        ]);
    }

    /**
     * Show create page
     *
     * @return Response
     */
    public function create()
    {
        return Inertia::render('Reminders/Create', [
            'reminder_name_options' => convertToSelectOptions(ReminderName::getValues()),
            'reminder_every_options' => convertToSelectOptions(ReminderEvery::getValues()),
            'whatsapp_template_options' => convertToSelectOptions($this->reminderCrudApplication->getWhatsappTemplateOptions(), 'id', 'namespace'),
        ]);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show($id)
    {
        $data = $this->reminderCrudApplication->findById((int) $id);

        return Inertia::render('Reminders/Detail', [
            'data' => new DetailResource($data),
        ]);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit($id)
    {
        $data = $this->reminderCrudApplication->findById((int) $id);

        return Inertia::render('Reminders/Edit', [
            'reminder_name_options' => convertToSelectOptions(ReminderName::getValues()),
            'reminder_every_options' => convertToSelectOptions(ReminderEvery::getValues()),
            'whatsapp_template_options' => convertToSelectOptions($this->reminderCrudApplication->getWhatsappTemplateOptions(), 'id', 'namespace'),
            'data' => new EditResource($data),
        ]);
    }

    /**
     * Action create request
     *
     * @param FormCreateRequest $request
     * @return RedirectResponse|Redirector
     */
    public function store(FormCreateRequest $request)
    {
        $data = $this->reminderCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/reminders/{$data->id}", 'Data reminder berhasil ditambahkan');
    }

    /**
     * Action update request
     *
     * @param FormUpdateRequest $request
     * @param int $id
     * @return RedirectResponse|Redirector
     * @throws \Throwable
     */
    public function update(FormUpdateRequest $request, $id)
    {
        $id = (int) $id;
        $this->reminderCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/reminders/{$id}", 'Data reminder berhasil perbaharui');
    }
}
