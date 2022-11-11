<?php

return [

    /**
     * Hidup dan matikan service LDAP Auth pada halaman login
     */
    'ldap_auth' => env('LDAP_AUTH', false),
    'ldap_search' => env('LDAP_SEARCH', false),

    /**
     * Mode on/off notifikasi email or whatsapp
     */
    'send_notification_email' => env('SEND_NOTIFICATION_EMAIL', false),
    'send_notification_whatsapp' => env('SEND_NOTIFICATION_WHATSAPP', false),
    'send_reminder_on' => env('SEND_REMINDER_ON', false),

    'jatis_wa_host' => env('JATIS_WA_HOST', ''),
    'jatis_wa_client' => env('JATIS_WA_CLIENT', ''),
    'jatis_wa_number' => env('JATIS_WA_NUMBER', ''),
    'jatis_wa_sender' => env('JATIS_WA_SENDER', ''),
    'jatis_wa_username' => env('JATIS_WA_USERNAME', ''),
    'jatis_wa_password' => env('JATIS_WA_PASSWORD', ''),

    'mode_single_login' => env('MODE_SINGLE_LOGIN', false),

    'sherma_sync_on' => env('SHERMA_SYNC_ON', false),

];
