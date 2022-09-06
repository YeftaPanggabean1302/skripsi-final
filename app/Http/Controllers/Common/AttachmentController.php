<?php

namespace App\Http\Controllers\Common;

use App\Domain\Common\Applications\AttachmentApplication;
use App\Http\Controllers\Controller;
use App\Http\Requests\Common\AttachmentRequest;
use App\Shareds\ApplicationLayer;
use Illuminate\Contracts\Filesystem\FileNotFoundException;

class AttachmentController extends Controller
{
    public function __construct(
        private AttachmentApplication $attachmentApplication
    )
    {
    }

    /**
     * Fungsi ini untuk upload file
     *
     * @param AttachmentRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(AttachmentRequest $request): \Illuminate\Http\JsonResponse
    {
        $upload = $this->attachmentApplication->uploaded($request);

        return ApplicationLayer::responseUploadSuccess(...$upload);
    }

    /**
     * Fungsi ini untuk menampilkan file
     *
     * @param string $module
     * @param string $filename
     * @return \Illuminate\Http\Response
     * @throws FileNotFoundException
     */
    public function show(string $module, string $filename): \Illuminate\Http\Response
    {
        return $this->attachmentApplication->displayFile($module . '/' . $filename);
    }

    /**
     * Fungsi ini untuk menghapus file
     *
     * @param string $module
     * @param string $filename
     * @return \Illuminate\Http\JsonResponse
     */
    public function delete(string $module, string $filename): \Illuminate\Http\JsonResponse
    {
        $this->attachmentApplication->fileDeleted($module . '/' . $filename);

        return response()->json('');
    }
}
