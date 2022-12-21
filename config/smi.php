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

    /*
     * List Dashboard charts:
     * ===============================
     *
     * total_proposal
     * total_program_realization
     * budget_realization_percentage
     * proposal_progress_percentages
     * commitment_budget
     * paid_proposal_by_stakeholder
     * paid_proposal_by_province
     * paid_proposal_by_region
     * distribution_memo_commitment_percentage
     * distribution_memo_commitment_percentage_table
     */
    'dashboard_active' => env('DASHBOARD_ACTIVE', 'total_proposal,total_program_realization,budget_realization_percentage,proposal_progress_percentages,commitment_budget,paid_proposal_by_stakeholder,paid_proposal_by_province,paid_proposal_by_region,distribution_memo_commitment_percentage,distribution_memo_commitment_percentage_table'),

    'enable_minutes_schedule' => env('ENABLE_MINUTES_SCHEDULE', false),
    'minutes_schedule' => env('MINUTES_SCHEDULE', 5),

    /*
     * Order lists generate body whatsapp:
     * ===================================
     *
     * user_name
     * request_number
     * request_type
     * request_status
     * request_name
     * link_original
     */
    'order_lists_whatsapp_body' => env('ORDER_LISTS_WHATSAPP_BODY', 'request_number,request_type,request_status,request_name,link_original')

];
