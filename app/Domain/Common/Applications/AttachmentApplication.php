<?php

namespace App\Domain\Common\Applications;

use App\Http\Requests\Common\AttachmentRequest;
use Illuminate\Contracts\Filesystem\FileNotFoundException;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Facades\Storage;

class AttachmentApplication
{
    /**
     * fungsi ini untuk proses upload attachment
     *
     * @param AttachmentRequest $request
     * @return array
     */
    public function uploaded(AttachmentRequest $request): array
    {
        $filename = $request->file('upload_file')->hashName();
        $path = $request->file('upload_file')->storeAs($request->module, $filename, 'public');

        return [
            'filename' => $filename,
            'path' => $path,
        ];
    }

    /**
     * Fungsi ini untuk menampilkan file berdasarkan path
     *
     * @param string $path
     * @return \Illuminate\Http\Response
     * @throws FileNotFoundException
     */
    public function displayFile(string $path): \Illuminate\Http\Response
    {
        $path = Storage::disk('public')->path($path);
        if (!File::exists($path)) {
            abort(404);
        }

        $file = File::get($path);
        $type = File::mimeType($path);
        $response = Response::make($file, 200);
        $response->header('Content-Type', $type);

        return $response;
    }

    /**
     * Fungsi ini untuk menghapus file berdasarkan path
     *
     * @param string $path
     * @return void
     */
    public function fileDeleted(string $path): void
    {
        $path = Storage::disk('public')->path($path);
        if (!File::exists($path)) {
            abort(404);
        }

        File::delete($path);
    }
}
