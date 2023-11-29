import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    MemoStatus,
    statusMemoColors,
    TDataMemo,
} from "@/Modules/DistributionMemo";
import { TDataPermission } from "@/Modules/Permission";
import { checkPermission } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Space, Modal } from "antd";
import { ExclamationCircleFilled } from "@ant-design/icons";
import React from "react";
import DetailHeader from "@/Components/Header/DetailHeader";

interface IDistributionMemoHeaderProps {
    memo: TDataMemo;
    permissions: TDataPermission[];
}

const DistributionMemoHeader: React.FC<IDistributionMemoHeaderProps> = ({
    memo,
    permissions,
}) => {
    const handleEdit = () => {
        return Inertia.get(`${Route.UpdateDistributionMemo}/${memo?.id}`);
    };

    const handleApproval = () => {
        return Inertia.get(`${Route.DistributionMemo}/${memo?.id}/approval`);
    };

    const handleUploadFinal = () => {
        return Inertia.get(
            `${Route.DistributionMemo}/${memo?.id}/final-upload`,
        );
    };

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(
                    `${EndpointRoute.DeleteDistributionMemo}/${memo?.id}`,
                );
            },
        });
    };

    const isHasPermissionEditDoneDistributionMemo =
        checkPermission(
            permissions,
            Permission.editMemoPenyaluranSetelahMemoPenyaluranSelesai,
        ) && MemoStatus.Done === memo?.status;

    const isHasPermissionEditDistributionMemo =
        checkPermission(permissions, Permission.editMemoPenyaluran) &&
        MemoStatus.DraftMemo === memo?.status;

    const isHasPermissionRevisionDistributionMemo =
        checkPermission(permissions, Permission.editMemoPenyaluran) &&
        memo?.status === MemoStatus.Feedback;

    const isHasPermissionApprovalDistributionMemo =
        checkPermission(permissions, Permission.keputusanMemoPenyaluran) &&
        memo?.status === MemoStatus.NeedApproval;

    const isHasPermissionUploadFinalDistributionMemo =
        checkPermission(permissions, Permission.uploadMemoPenyaluranFinal) &&
        memo?.status === MemoStatus.ApproveMemo;

    const isHasPermissionDeleteDistributionMemo =
        checkPermission(permissions, Permission.hapusMemoPenyaluran) &&
        memo?.status === MemoStatus.DraftMemo;

    return (
        <DetailHeader
            status="Status Memo :"
            tagLabel={`${memo?.status} Memo`}
            tagColor={statusMemoColors[memo?.status]}
            actions={
                <>
                    {isHasPermissionEditDistributionMemo && (
                        <Space>
                            <Button onClick={handleEdit}>Edit</Button>
                        </Space>
                    )}
                    {isHasPermissionEditDoneDistributionMemo && (
                        <Space>
                            <Button onClick={handleEdit}>Edit</Button>
                        </Space>
                    )}

                    {isHasPermissionRevisionDistributionMemo && (
                        <Space>
                            <Button
                                href={`${Route.UpdateDistributionMemo}/${memo.id}`}
                                type="primary"
                            >
                                Revisi
                            </Button>
                        </Space>
                    )}

                    {isHasPermissionApprovalDistributionMemo && (
                        <Space>
                            <Button onClick={handleApproval} type="primary">
                                Persetujuan Memo
                            </Button>
                        </Space>
                    )}

                    {isHasPermissionUploadFinalDistributionMemo && (
                        <Space>
                            <Button onClick={handleUploadFinal} type="primary">
                                Upload Final Memo
                            </Button>
                        </Space>
                    )}

                    {isHasPermissionDeleteDistributionMemo && (
                        <Space>
                            <Button
                                onClick={handleDelete}
                                type="primary"
                                danger
                            >
                                Hapus
                            </Button>
                        </Space>
                    )}
                </>
            }
        />
    );
};

export default DistributionMemoHeader;
