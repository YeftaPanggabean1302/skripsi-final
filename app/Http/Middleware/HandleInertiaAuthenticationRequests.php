<?php

namespace App\Http\Middleware;

use App\Http\Resources\Notification\NotificationResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Inertia\Middleware;

class HandleInertiaAuthenticationRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     * @var string
     */
    protected $rootView = 'authentication';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     * @param  \Illuminate\Http\Request  $request
     * @return string|null
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Defines the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     * @param  \Illuminate\Http\Request  $request
     * @return array
     */
    public function share(Request $request): array
    {
        $parentSharedData = parent::share($request);

        // remove default intertia 422 errors bags
        unset($parentSharedData['errors']);

        return array_merge($parentSharedData, [
            // Success Flash Message
            'success' => function () {
                return Session::get('success');
            },

            // Error Flash Message
            'error' => function () {
                if (Session::has('errors')) {
                    // Transform from {"key1":["The key1 field is required."], ...} into {"key1": "The key1 field is required.", ...}
                    $errorsData = collect(Session::get('errors')->getBag('default')->getMessages())->map(function ($messages, $key) {
                        return implode(", ", $messages);
                    })->toArray();
                    return [
                        'statusCode' => 422,
                        'message' => "",
                        'errors' => $errorsData
                    ];
                } elseif (Session::has('error')) {
                    return Session::get('error');
                } else {
                    return null;
                }
            },

            // Currect User
            'user' => function () {
                $user = Auth::user() ?? null;
                $userInfo = null;
                if ($user) {
                    $role = $user->role;
                    $userInfo = [
                        'email' => $user->email,
                        'id' => $user->id,
                        'name' => $user->name,
                        'role' => $user->role,
                        'unreadNotifications' => new NotificationResource(auth()->user()->unreadNotifications),
                        'totalUnreadNofications' => auth()->user()->unreadNotifications->count(),
                    ];
                    $userInfo['role']['permissions'] = $role->permissions->pluck('key');
                }
                return [
                    'info' => $userInfo
                ];
            },
        ]);
    }
}
