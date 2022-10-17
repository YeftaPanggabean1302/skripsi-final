export type TFormSurvey = {
    condition: string;
    upload_file: string;
};

export type TApprovalSurvey = {
    upload_file: string;
    approve: string;
};

export type TUploadFinalSurvey = {
    upload_file: string;
};

export type TDataSurvey = {
    data: {
        approvals: {
            attachment: {
                created_at: string;
                updated_at: string;
                upload_file: string;
                upload_file_url: string;
                version: number;
            };
        }[];
        attachments: [
            {
                created_at: string;
                updated_at: string;
                upload_file: string;
                upload_file_url: string;
                version: number;
            },
        ];
        condition: string | null;
        id: number;
        status: string | null;
    };
};
