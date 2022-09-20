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
                upload_file_url: string;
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

export enum ESurveyStatus {
    Process = "Proses",
    Draft = "Draft",
    Upload = "Upload",
    Done = "Done",
}
