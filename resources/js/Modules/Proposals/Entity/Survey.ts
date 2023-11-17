export type TFormSurvey = {
    condition: string;
    upload_file: string;
    approve?: string;
    rejected_number: string;
    with_rejected_document: boolean;
};

export type TApprovalSurvey = {
    approve: string;
    is_generate: boolean;
    rejected_number: string;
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
