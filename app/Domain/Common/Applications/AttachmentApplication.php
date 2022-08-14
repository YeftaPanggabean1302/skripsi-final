<?php

namespace App\Domain\Common\Applications;

use App\Http\Requests\Common\AttachmentRequest;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Facades\Storage;

class AttachmentApplication
{
    public function uploadedWithoutSave(AttachmentRequest $request)
    {
        $filename = $request->file('file')->hashName();
        $path = $request->file('file')->storeAs($request->module, $filename);

        return [
            'filename' => $filename,
            'path' => $path,
        ];
    }

    public function displayFile(string $path)
    {
        $path = Storage::path($path);
        if (!File::exists($path)) {
            abort(404);
        }

        $file = File::get($path);
        $type = File::mimeType($path);
        $response = Response::make($file, 200);
        $response->header('Content-Type', $type);

        return $response;
    }

    public function fileDeleted(string $path): void
    {
        $path = Storage::path($path);
        if (!File::exists($path)) {
            abort(404);
        }

        File::delete($path);
    }
}
