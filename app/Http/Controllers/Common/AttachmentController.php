<?php

namespace App\Http\Controllers\Common;

use App\Domain\Common\Applications\AttachmentApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\Common\AttachmentRequest;
use App\Shareds\ApplicationLayer;

class AttachmentController extends Controller
{
    public function __construct(
        private AttachmentApplication $attachmentApplication
    )
    {
    }

    public function store(AttachmentRequest $request)
    {
        $upload = $this->attachmentApplication->uploadedWithoutSave($request);

        return ApplicationLayer::responseUploadSuccess(...$upload);
    }

    public function show(string $module, string $filename)
    {
        return $this->attachmentApplication->displayFile($module . '/' . $filename);
    }

    public function delete(string $module, string $filename)
    {
        $this->attachmentApplication->fileDeleted($module . '/' . $filename);

        return response()->json('');
    }
}
