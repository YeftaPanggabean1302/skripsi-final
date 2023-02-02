import DetailHeader from "@/Components/Header/DetailHeader";
import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    DraftPKSStatus,
    statusDraftPKSColors,
    TDataDetailDraftPKS,
} from "@/Modules/DraftPKS";
import { TDataPermission } from "@/Modules/Permission";
import { statusPKSColors } from "@/Modules/PKS";
import { EProposalStatus } from "@/Modules/Proposals";
import { checkPermission } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Modal, Row, Space, Tag, Typography } from "antd";
import React from "react";

interface IDraftPKSHeaderProps {
    pks: TDataDetailDraftPKS;
    permissions: TDataPermission[];
}

const DraftPKSHeader: React.FC<IDraftPKSHeaderProps> = ({
    pks,
    permissions,
}) => {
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

    const isHasPermissionEditDraftPKS = checkPermission(
        permissions,
        Permission.editDraftPks,
    );
    const isHasPermissionDeleteDraftPKS = checkPermission(
        permissions,
        Permission.hapusDraftPks,
    );

    return (
        <DetailHeader
            status="Status Draft PKS :"
            tagLabel={pks?.status}
            tagColor={statusDraftPKSColors[pks?.status]}
            actions={
                <>
                    {isHasPermissionEditDraftPKS &&
                        pks?.status === EProposalStatus.Draft && (
                            <Button onClick={handleEdit}>Edit</Button>
                        )}
                    {isHasPermissionDeleteDraftPKS &&
                        pks?.status === EProposalStatus.Draft && (
                            <Button
                                type="primary"
                                danger
                                onClick={handleDelete}
                            >
                                Hapus
                            </Button>
                        )}
                </>
            }
        />
    );
};

export default DraftPKSHeader;
