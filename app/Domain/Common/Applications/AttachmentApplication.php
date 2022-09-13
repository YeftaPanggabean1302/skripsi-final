<?php

namespace App\Domain\Common\Applications;

use App\Http\Requests\Common\AttachmentRequest;
use Illuminate\Contracts\Filesystem\FileNotFoundException;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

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
        $filename = $this->generateFilename($request->prefix ?? $request->module, $request->version) . '.' . $request->file('upload_file')->getClientOriginalExtension();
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

    /**
     * Generate filename with params
     *
     * @param string|null $prefix
     * @param int|null $version
     * @return string
     */
    public function generateFilename(?string $prefix, ?int $version = 0): string
    {
        if (!is_null($prefix) && $prefix !== 'null') {
            $filename = Str::of($prefix)->slug('')->studly()->limit(5, '') . '_Ref' . $version . '_' . time();
        } else {
            $filename = Str::random(5) . '_Ref' . $version . '_' . time();
        }

        return $filename;
    }
}
