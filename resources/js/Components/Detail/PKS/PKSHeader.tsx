import { Permission } from "@/Enums/Permission";
import { Route } from "@/Enums/Route";
import { TDataPermission } from "@/Modules/Permission";
import { PKSStatus, TDataPKS } from "@/Modules/PKS";
import { checkPermission } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Row, Space, Tag, Typography } from "antd";
import React from "react";

interface IPKSHeaderProps {
    pks: TDataPKS;
    permissions: TDataPermission[];
    roleId: number;
    rolePhaseId: string|number;
}

const PKSHeader: React.FC<IPKSHeaderProps> = ({
    pks,
    permissions,
    roleId,
    rolePhaseId,
}) => {
    const getStatusPKSColor = (status: string) => {
        switch (status) {
            case PKSStatus.ProcessUpdatePKS:
                return "red";
            case PKSStatus.DonePKS:
            case PKSStatus.ApprovalPKS:
            case PKSStatus.UploadFinalPKS:
            case PKSStatus.UploadVerbalSheetPKS:
                return "green";
            case PKSStatus.FeedbackPKS:
                return "yellow";
            default:
                return undefined;
        }
    };

    const handleEdit = () => {
        return Inertia.get(`${Route.UpdatePKS}/${pks?.id}`);
    };

    const handleUploadFinalPKS = () => {
        return Inertia.get(`${Route.PKS}/${pks?.id}/upload-final`);
    };

    const handleApprovalPKS = () => {
        return Inertia.get(`${Route.PKS}/${pks?.id}/approval`);
    };

    const handleUploadVerbalSheetPKS = () => {
        return Inertia.get(`${Route.PKS}/${pks?.id}/upload-verbal`);
    };

    const isHasPermissionApproval =
        checkPermission(permissions, Permission.keputusanPks) &&
        pks?.status === PKSStatus.ApprovalPKS &&
        roleId === Number(rolePhaseId);

    const isHasPermissionUploadVerbal =
        checkPermission(permissions, Permission.uploadPksVerbal) &&
        pks?.status === PKSStatus.UploadVerbalSheetPKS;

    const isHasPermissionUploadFinal =
        checkPermission(permissions, Permission.uploadPksFinal) &&
        pks?.status === PKSStatus.UploadFinalPKS;

    const isHasPermissionEdit =
        checkPermission(permissions, Permission.editPks) &&
        pks?.status === PKSStatus.ProcessUpdatePKS;

    return (
        <Row>
            <Col span={12}>
                <Typography.Text type="secondary">
                    Status Proposal :
                </Typography.Text>
                <Tag
                    color={getStatusPKSColor(pks?.status)}
                    style={{ marginLeft: "0.75rem" }}
                >
                    {pks?.status}
                </Tag>
            </Col>
            <Col span={12} style={{ textAlign: "end" }}>
                {isHasPermissionApproval && (
                    <Space>
                        <Button onClick={handleApprovalPKS} type="primary">
                            Keputusan Kepala Fungsi TJSL
                        </Button>
                    </Space>
                )}

                {isHasPermissionApproval && (
                    <Space>
                        <Button onClick={handleApprovalPKS} type="primary">
                            Keputusan PIC DH
                        </Button>
                    </Space>
                )}

                {isHasPermissionApproval && (
                    <Space>
                        <Button onClick={handleApprovalPKS} type="primary">
                            Keputusan Direktur
                        </Button>
                    </Space>
                )}

                {isHasPermissionUploadVerbal && (
                    <Space>
                        <Button
                            onClick={handleUploadVerbalSheetPKS}
                            type="primary"
                        >
                            Upload Lembar Verbal
                        </Button>
                    </Space>
                )}

                {isHasPermissionUploadFinal && (
                    <Space>
                        <Button
                            style={{ marginLeft: "1rem" }}
                            onClick={handleUploadFinalPKS}
                            type="primary"
                        >
                            Upload Final PKS
                        </Button>
                    </Space>
                )}

                {isHasPermissionEdit && (
                    <Space>
                        <Button
                            style={{ marginLeft: "1rem" }}
                            onClick={handleEdit}
                        >
                            Edit
                        </Button>
                    </Space>
                )}
            </Col>
        </Row>
    );
};

export default PKSHeader;
