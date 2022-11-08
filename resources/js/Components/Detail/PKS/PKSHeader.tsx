import { Permission } from "@/Enums/Permission";
import { Role } from "@/Enums/Role";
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
    rolePhaseId: string | number;
    roleName: string;
    templateVerbalLink: string;
}

const PKSHeader: React.FC<IPKSHeaderProps> = ({
    pks,
    permissions,
    roleId,
    rolePhaseId,
    roleName,
    templateVerbalLink,
}) => {
    const getStatusPKSColor = (status: string) => {
        switch (status) {
            case PKSStatus.ProcessUpdatePKS:
            case PKSStatus.DraftPKS:
                return "red";
            case PKSStatus.DonePKS:
            case PKSStatus.ApprovalPKS:
            case PKSStatus.UploadFinalPKS:
            case PKSStatus.UploadVerbalSheetPKS:
            case PKSStatus.ApprovedPKS:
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
        return Inertia.get(`${Route.PKS}/approval/${pks?.id}`);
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
        (pks?.status === PKSStatus.ProcessUpdatePKS ||
            pks?.status === PKSStatus.FeedbackPKS ||
            pks?.status === PKSStatus.DraftPKS);

    const isHasPermissionDownload =
        pks?.status === PKSStatus.UploadVerbalSheetPKS &&
        roleName === Role.TJSL_STAFF;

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
                {isHasPermissionApproval && roleName === Role.TJSL_STAFF && (
                    <Space>
                        <Button onClick={handleApprovalPKS} type="primary">
                            Keputusan Staff TJSL
                        </Button>
                    </Space>
                )}

                {isHasPermissionApproval &&
                    roleName === Role.TJSL_FUNCTION_HEAD && (
                        <Space>
                            <Button onClick={handleApprovalPKS} type="primary">
                                Keputusan Kepala Fungsi TJSL
                            </Button>
                        </Space>
                    )}

                {isHasPermissionApproval && roleName === Role.DH_PIC && (
                    <Space>
                        <Button onClick={handleApprovalPKS} type="primary">
                            Keputusan PIC DH
                        </Button>
                    </Space>
                )}

                {isHasPermissionApproval && roleName === Role.DSP_DIRECTOR && (
                    <Space>
                        <Button onClick={handleApprovalPKS} type="primary">
                            Keputusan Direktur
                        </Button>
                    </Space>
                )}

                {isHasPermissionDownload && (
                    <Space>
                        <Button
                            target="_blank"
                            href={templateVerbalLink}
                            icon={
                                <img
                                    src="/images/download.svg"
                                    style={{
                                        marginRight: "10px",
                                    }}
                                />
                            }
                            style={{
                                color: "#01048A",
                                borderColor: "#01048A",
                            }}
                        >
                            Download Template LV
                        </Button>
                    </Space>
                )}

                {isHasPermissionUploadVerbal && (
                    <Space>
                        <Button
                            onClick={handleUploadVerbalSheetPKS}
                            type="primary"
                            style={{ marginLeft: "0.5rem" }}
                        >
                            Upload Lembar Verbal
                        </Button>
                    </Space>
                )}

                {isHasPermissionUploadFinal && (
                    <Space>
                        <Button
                            style={{ marginLeft: "0.5rem" }}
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
                            style={{ marginLeft: "0.5rem" }}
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
