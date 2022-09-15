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

export enum EFsaStatus {
    Process = "Proses",
    Draft = "Draft",
    Upload = "Upload",
    Done = "Done",
}
