export type TFormFsa = {
    condition: string;
    upload_file: string;
};

export type TApprovalFSA = {
    upload_file: string;
    approve: string;
};

export type TUploadFinalFSA = {
    upload_file: string;
};

export type TDataFSA = {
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
