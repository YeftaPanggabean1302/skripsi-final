<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Session;

/**
 * Return `$default` if `$value` is null or empty or not in `$constraints`
 */
function getValueOrDefault($value, array $constraints, $default)
{
    return $value
        ? (array_search($value, $constraints) >= 0 ? $value : $default)
        : $default;
}

/**
 * Return `$default` if `$value` is null or empty or not in `$constraints`
 */
function setShareProps(array $defaultShareProps)
{
    unset($defaultShareProps['errors']);
    $error = [
        'statusCode' => 400,
        'message' => "",
        'errors' => []
    ];

    if (Session::get('success')) {
        $success = Session::get('success');
        Session::remove('success');
        return array_merge($defaultShareProps, [
            'success' => $success
        ]);
    } else if (Session::get('errors')) {
        foreach (Session::get('errors')->getBag('default')->getMessages() as $key => $errorMessages) {
            array_push($error['errors'], ['property' => $key, 'message' => implode(", ", $errorMessages)]);
        }
        $error['statusCode'] = 422;
    } else if (Session::get('error')) {
        $error = Session::get('error');
    }

    $user = Auth::user() ?? null;
    $userInfo = null;
    if ($user) {
        $role = $user->role;
        $userInfo = [
            'email' => $user->email,
            'name' => $user->name,
            'role' => $user->role
        ];
        $userInfo['role']['permissions'] = $role->permissions->toArray();
    }

    return array_merge($defaultShareProps, [
        'error' => $error,
        'user' => [
            'info' =>  $userInfo
        ]
    ]);
}
