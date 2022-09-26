import { Route } from "@/Enums/Route";
import { TDataPermission } from "@/Modules/Permission";
import { PKSStatus, TDataPKS } from "@/Modules/PKS";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Row, Space, Tag, Typography } from "antd";
import React from "react";

interface IPKSHeaderProps {
    pks: TDataPKS;
    permissions: TDataPermission[];
}

const PKSHeader: React.FC<IPKSHeaderProps> = ({ pks, permissions }) => {
    const getStatusFPKKColor = (status: string) => {
        switch (status) {
            case PKSStatus.DraftPKS:
                return "red";
            case PKSStatus.ApprovePKS ||
                PKSStatus.DraftLRPKS ||
                PKSStatus.LRApprovePKS:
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

    const handleUploadPKS = () => {
        return Inertia.get(`${Route.PKS}/${pks?.id}/upload`);
    };

    return (
        <Row>
            <Col span={12}>
                <Typography.Text type="secondary">
                    Status Proposal :
                </Typography.Text>
                <Tag
                    color={getStatusFPKKColor(pks?.status)}
                    style={{ marginLeft: "0.75rem" }}
                >
                    {pks?.status}
                </Tag>
            </Col>
            <Col span={12} style={{ textAlign: "end" }}>
                {pks?.status === PKSStatus.ApprovePKS && (
                    <Space>
                        <Button onClick={handleUploadPKS} type="primary">
                            Upload PKS
                        </Button>
                    </Space>
                )}
                {pks?.status === PKSStatus.DraftPKS && (
                    <Space>
                        <Button onClick={handleEdit}>Edit</Button>
                    </Space>
                )}
            </Col>
        </Row>
    );
};

export default PKSHeader;
