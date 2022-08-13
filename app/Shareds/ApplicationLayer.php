<?php

namespace App\Shareds;

class ApplicationLayer
{
    /**
     * Response success after actions
     *
     * @param string $path redirect to path
     * @param string $message display message after redirect
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public static function responseSuccess(string $path, string $message)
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
     * @return \Illuminate\Routing\Redirector|\Illuminate\Http\RedirectResponse
     */
    public static function responseError(string $path, int $statusCode, string $message)
    {
        return redirect($path, 'error', [
            'statusCode' => $statusCode,
            'message' => $message
        ]);
    }

    public static function responseUploadSuccess(string $module, string $filename)
    {
        return response()->json([
            'uid' => $filename,
            'name' => $filename,
            'status' => 'done',
            'url' => url("/commons/attachment/show/{$module}/{$filename}"),
        ]);
    }
}
