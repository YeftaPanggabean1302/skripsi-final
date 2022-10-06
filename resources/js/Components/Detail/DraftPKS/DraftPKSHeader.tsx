import { Route } from "@/Enums/Route";
import { DraftPKSStatus, TDataDetailDraftPKS } from "@/Modules/DraftPKS";
import { TDataPermission } from "@/Modules/Permission";
import { EProposalStatus } from "@/Modules/Proposals";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Row, Space, Tag, Typography } from "antd";
import React from "react";

interface IDraftPKSHeaderProps {
    pks: TDataDetailDraftPKS;
    permissions: TDataPermission[];
}

const DraftPKSHeader: React.FC<IDraftPKSHeaderProps> = ({ pks }) => {
    const getStatusPKSColor = (status: string) => {
        switch (status) {
            case DraftPKSStatus.LEGAL_REVIEW_REQUEST:
                return "green";
            default:
                return undefined;
        }
    };
    const handleEdit = () => {
        return Inertia.visit(`${Route.UpdateDraftPKS}/${pks?.id}`);
    };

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
                {pks?.status === EProposalStatus.Draft && (
                    <Space>
                        <Button onClick={handleEdit}>Edit</Button>
                    </Space>
                )}
            </Col>
        </Row>
    );
};

export default DraftPKSHeader;
