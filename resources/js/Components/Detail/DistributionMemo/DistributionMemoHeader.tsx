import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import { MemoStatus, TDataMemo } from "@/Modules/DistributionMemo";
import { TDataPermission } from "@/Modules/Permission";
import { checkPermission } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Row, Space, Tag, Typography, Modal } from "antd";
import { ExclamationCircleFilled } from "@ant-design/icons";
import React from "react";

interface IDistributionMemoHeaderProps {
    memo: TDataMemo;
    permissions: TDataPermission[];
}

const DistributionMemoHeader: React.FC<IDistributionMemoHeaderProps> = ({
    memo,
    permissions,
}) => {
    const getStatusMemoColor = (status: string) => {
        switch (status) {
            case MemoStatus.DraftMemo:
                return "gold";
            case MemoStatus.NeedApproval:
                return "orange";
            case MemoStatus.ApproveMemo:
                return "green";
            case MemoStatus.Feedback:
                return "blue";
            default:
                return undefined;
        }
    };

    const handleEdit = () => {
        return Inertia.get(`${Route.UpdateDistributionMemo}/${memo?.id}`);
    };

    const handleApproval = () => {
        return Inertia.get(`${Route.DistributionMemo}/${memo?.id}/approval`);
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

    const isHasPermissionEditDistributionMemo = checkPermission(
        permissions,
        Permission.editMemoPenyaluran,
    );

    return (
        <Row>
            <Col span={12}>
                <Typography.Text type="secondary">
                    Status Proposal :
                </Typography.Text>
                <Tag
                    color={getStatusMemoColor(memo?.status)}
                    style={{ marginLeft: "0.75rem" }}
                >
                    {memo?.status}
                </Tag>
            </Col>
            <Col span={12} style={{ textAlign: "end" }}>
                {isHasPermissionEditDistributionMemo &&
                    memo?.status === MemoStatus.DraftMemo && (
                        <Space>
                            <Button onClick={handleEdit}>Edit</Button>
                        </Space>
                    )}

                {isHasPermissionEditDistributionMemo &&
                    memo?.status === MemoStatus.Feedback && (
                        <Space>
                            <Button
                                href={`${Route.UpdateDistributionMemo}/${memo.id}`}
                                type="primary"
                            >
                                Revisi
                            </Button>
                        </Space>
                    )}

                {checkPermission(
                    permissions,
                    Permission.keputusanMemoPenyaluran,
                ) &&
                    memo?.status === MemoStatus.NeedApproval && (
                        <Space>
                            <Button onClick={handleApproval} type="primary">
                                Keputusan Memo
                            </Button>
                        </Space>
                    )}

                {checkPermission(permissions, Permission.hapusMemoPenyaluran) &&
                    memo?.status === MemoStatus.DraftMemo && (
                        <Space>
                            <Button
                                onClick={handleDelete}
                                type="primary"
                                danger
                                style={{ marginLeft: "1rem" }}
                            >
                                Hapus Memo
                            </Button>
                        </Space>
                    )}
            </Col>
        </Row>
    );
};

export default DistributionMemoHeader;
