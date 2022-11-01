export type TUnreadNotificationData = {
    link: string;
    link_original: string;
    request_name: string;
    request_number: string;
    request_status: string;
    request_type: string;
    user_name: string;
};

export type TUnreadNotification = {
    created_at: Date;
    id: string;
    notifiable_id: string;
    data: TUnreadNotificationData;
};
