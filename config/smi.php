<?php

return [

    /**
     * Hidup dan matikan service LDAP Auth pada halaman login
     */
    'ldap_auth' => env('LDAP_AUTH', false),

    'send_notification_email' => env('SEND_NOTIFICATION_EMAIL', false),
    'send_notification_whatsapp' => env('SEND_NOTIFICATION_WHATSAPP', false),

];
