import { EndpointRoute } from "@/Enums/Route";
import { TAttachment } from "@/Modules/Common";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { InertiaLink } from "@inertiajs/inertia-react";
import { Button, Divider, Modal, Space, Typography, notification } from "antd";
import React from "react";

interface IRecord {
    beneficiary_documents_id?: number;
    support_document_id?: number;
    support_documents_name?: string;
    attachment?: {
        upload_file: string;
        upload_file_url: string;
    };
    document_attachment?: TAttachment;
    document_id?: number;
    document_name?: string;
    is_selected?: boolean;
}

interface IActionBeneficiaryDocument {
    key: React.Key;
    handlePermissionEdit?: () => boolean;
    handlePermissionEditStatusDone?: () => boolean;
    beneficiaryId: number | string;
    module: string;
    moduleId: number;
    moduleRoute: string;
    record: IRecord;
}

const ActionBeneficiaryDocument: React.FC<IActionBeneficiaryDocument> = ({
    handlePermissionEdit = () => true,
    handlePermissionEditStatusDone = () => false,
    record,
    ...props
}: IActionBeneficiaryDocument) => {
    const handleDeleteDocumentInRowTable = (
        e: React.MouseEvent<HTMLElement>,
        record: IRecord,
    ) => {
        e.preventDefault();
        Modal.confirm({
            title: "Anda yakin ingin menghapus dokumen ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Ya",
            okType: "primary",
            cancelText: "Tidak",
            centered: true,
            onOk() {
                Inertia.delete(
                    `${EndpointRoute.CreateBeneficiaryDocument}/${
                        props.beneficiaryId
                    }/detach_document/${record.support_document_id}?${
                        props.module
                    }=${props.moduleId}&beneficiary_document_id=${
                        record.beneficiary_documents_id ?? record.document_id
                    }`,
                    {
                        onError: (err) => {
                            notification["error"]({
                                message: "Error",
                                description: err.message,
                            });
                        },
                    },
                );
            },
        });
    };

    return (
        <Space key={props.key} split={<Divider type="vertical" />}>
            {handlePermissionEdit() && (
                <InertiaLink
                    href={`${props.moduleRoute}/beneficiaries/${
                        props.beneficiaryId
                    }/edit-document/${record.support_document_id}?${
                        props.module
                    }=${props.moduleId}&beneficiary_document_id=${
                        record.beneficiary_documents_id ?? record.document_id
                    }`}
                >
                    <Typography.Text
                        style={{
                            color: "var(--blue-primary-5)",
                        }}
                    >
                        Edit
                    </Typography.Text>
                </InertiaLink>
            )}
            {handlePermissionEditStatusDone() && (
                <InertiaLink
                    href={`${props.moduleRoute}/beneficiaries/${
                        props.beneficiaryId
                    }/edit-document/${record.support_document_id}?${
                        props.module
                    }=${props.moduleId}&beneficiary_document_id=${
                        record.beneficiary_documents_id ?? record.document_id
                    }`}
                >
                    <Typography.Text
                        style={{
                            color: "var(--blue-primary-5)",
                        }}
                    >
                        Edit
                    </Typography.Text>
                </InertiaLink>
            )}

            <Button
                type="link"
                style={{
                    height: 0,
                    padding: 0,
                    fontSize: "12px",
                    outline: "none",
                    border: "none",
                }}
                onClick={(e) => handleDeleteDocumentInRowTable(e, record)}
            >
                <Typography.Text type="danger">Hapus</Typography.Text>
            </Button>
        </Space>
    );
};

export default ActionBeneficiaryDocument;
