<?php

namespace App\Shareds;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Redirector;

class ApplicationLayer
{
    /**
     * Response success after actions
     *
     * @param string $path redirect to path
     * @param string $message display message after redirect
     * @return Redirector|RedirectResponse
     */
    public static function responseSuccess(string $path, string $message): Redirector|RedirectResponse
    {
        return redirect($path)->with('success', [
            'statusCode' => 200,
            'message' => $message
        ]);
    }

    /**
     * Response error after actions
     *
     * @param string $path redirect to path
     * @param integer $statusCode status error code
     * @param string $message display message error
     * @return Redirector|RedirectResponse
     */
    public static function responseError(string $path, int $statusCode, string $message): Redirector|RedirectResponse
    {
        return redirect($path, 'error', [
            'statusCode' => $statusCode,
            'message' => $message
        ]);
    }

    /**
     * Response success after uploaded file
     *
     * @param string $filename
     * @param string $path
     * @return JsonResponse
     */
    public static function responseUploadSuccess(string $filename, string $path): JsonResponse
    {
        return response()->json([
            'uid' => $filename,
            'name' => $filename,
            'status' => 'done',
            'url' => $path,
        ]);
    }

    /**
     * Response json success
     *
     * @param Collection|array $data
     * @return JsonResponse
     */
    public static function responseJsonSuccess(Collection|array $data): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'statusCode' => 200,
            'data' => $data,
        ]);
    }
}
