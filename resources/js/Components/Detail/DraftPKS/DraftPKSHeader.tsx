import { EndpointRoute, Route } from "@/Enums/Route";
import {
    DraftPKSStatus,
    statusDraftPKSColors,
    TDataDetailDraftPKS,
} from "@/Modules/DraftPKS";
import { TDataPermission } from "@/Modules/Permission";
import { statusPKSColors } from "@/Modules/PKS";
import { EProposalStatus } from "@/Modules/Proposals";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Modal, Row, Space, Tag, Typography } from "antd";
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
        return Inertia.visit(`${EndpointRoute.UpdateDraftPKS}/${pks?.id}`);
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
                Inertia.delete(`${EndpointRoute.DeleteDraftPKS}/${pks?.id}`);
            },
        });
    };

    return (
        <Row align="middle">
            <Col span={12}>
                <Typography.Text type="secondary">
                    Status Draft PKS :
                </Typography.Text>
                <Tag
                    color={statusDraftPKSColors[pks?.status]}
                    style={{ marginLeft: "0.75rem" }}
                >
                    {pks?.status}
                </Tag>
            </Col>
            <Col span={12} style={{ textAlign: "end" }}>
                {pks?.status === EProposalStatus.Draft && (
                    <Space>
                        <Button onClick={handleEdit}>Edit</Button>
                        <Button type="primary" danger onClick={handleDelete}>
                            Hapus
                        </Button>
                    </Space>
                )}
            </Col>
        </Row>
    );
};

export default DraftPKSHeader;
