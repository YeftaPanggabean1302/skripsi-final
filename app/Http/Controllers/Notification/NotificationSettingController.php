<?php

namespace App\Http\Controllers\Notification;

use App\Domain\Notification\Applications\NotificationSettingCrudApplication;
use App\Domain\Notification\Applications\NotificationSettingIndexApplication;
use App\Domain\Notification\Enums\ModuleName;
use App\Domain\Notification\Enums\SubModuleName;
use App\Domain\Notification\Enums\TriggerStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\DataTableRequest;
use App\Http\Requests\Notification\NotificationSetting\FormCreateRequest;
use App\Http\Requests\Notification\NotificationSetting\FormUpdateRequest;
use App\Http\Resources\Notification\NotificationSetting\DetailResource;
use App\Http\Resources\Notification\NotificationSetting\EditResource;
use App\Http\Resources\Notification\NotificationSetting\IndexCollection;
use App\Shareds\ApplicationLayer;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class NotificationSettingController extends Controller
{
    public function __construct(
        private readonly NotificationSettingIndexApplication $notificationSettingIndexApplication,
        private readonly NotificationSettingCrudApplication $notificationSettingCrudApplication,
    )
    {
    }

    /**
     * Show index page
     *
     * @param DataTableRequest $request
     * @return Response
     */
    public function index(DataTableRequest $request)
    {
        $data = $this->notificationSettingIndexApplication->fetch($request);

        return Inertia::render('Notifications/Index', [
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
        return Inertia::render('Notifications/Create', [
            'module_options' => convertToSelectOptions(ModuleName::getValues()),
            'sub_module_options' => convertToSelectOptions(SubModuleName::getValues()),
            'trigger_status_options' => convertToSelectOptions(TriggerStatus::getValues()),
            'reminder_name_options' => convertToSelectOptions(
                $this->notificationSettingCrudApplication->getRemindersName(),
                'id',
                'name'
            ),
        ]);
    }

    /**
     * Show detail page
     *
     * @param int $id
     * @return Response
     */
    public function show(int $id)
    {
        $data = $this->notificationSettingCrudApplication->findById($id);

        return Inertia::render('Notifications/Detail', [
            'data' => new DetailResource($data),
        ]);
    }

    /**
     * Show edit page
     *
     * @param int $id
     * @return Response
     */
    public function edit(int $id)
    {
        $data = $this->notificationSettingCrudApplication->findById($id);

        return Inertia::render('Notifications/Edit', [
            'module_options' => convertToSelectOptions(ModuleName::getValues()),
            'sub_module_options' => convertToSelectOptions(SubModuleName::getValues()),
            'trigger_status_options' => convertToSelectOptions(TriggerStatus::getValues()),
            'reminder_name_options' => convertToSelectOptions(
                $this->notificationSettingCrudApplication->getRemindersName(),
                'id',
                'name'
            ),
            'data' => new EditResource($data),
        ]);
    }

    /**
     * Action create data
     *
     * @param FormCreateRequest $request
     * @return RedirectResponse
     */
    public function store(FormCreateRequest $request)
    {
        $data = $this->notificationSettingCrudApplication->create($request->validated());

        return ApplicationLayer::responseSuccess("/notification-settings/{$data->id}", "Data notifikasi berhasil ditambahkan");
    }

    /**
     * Action update data
     *
     * @param FormUpdateRequest $request
     * @param int $id
     * @return RedirectResponse
     */
    public function update(FormUpdateRequest $request, int $id)
    {
        $this->notificationSettingCrudApplication->update($id, $request->validated());

        return ApplicationLayer::responseSuccess("/notification-settings/{$id}", "Data notifikasi berhasil diperbaharui");
    }
}
