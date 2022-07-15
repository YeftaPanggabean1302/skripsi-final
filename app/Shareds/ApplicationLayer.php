<?php

namespace App\Shareds;

class ApplicationLayer
{
    public static function responseSuccess(string $path, string $message)
    {
        return redirect($path)->with('success', [
            'statusCode' => 200,
            'message' => $message
        ]);
    }

    public static function responseError(string $path, int $statusCode, string $message)
    {
        return redirect($path, 'error', [
            'statusCode' => $statusCode,
            'message' => $message
        ]);
    }
}
