<?php

return [
    'session' => [
        'auto_logout_enabled' => env('AUTO_LOGOUT_ENABLED', true),
        'auto_logout_second' => env('AUTO_LOGOUT_SECOND', 7200)
    ],
];
