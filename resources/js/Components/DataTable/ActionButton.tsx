import { Link } from "@inertiajs/inertia-react";
import { Space, Modal } from "antd";
import React from "react";
import ExclamationCircleFilled from "@ant-design/icons/ExclamationCircleFilled";
import DeleteOutlined from "@ant-design/icons/DeleteOutlined";
import EditOutlined from "@ant-design/icons/EditOutlined";
import EyeOutlined from "@ant-design/icons/EyeOutlined";

interface ActionButtonProps {
    showDetail?: boolean;
    showUpdate?: boolean;
    showDelete?: boolean;
    detailLink?: string;
    updateLink?: string;
    onDelete?: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({
    showDetail = true,
    showUpdate = true,
    showDelete = true,
    updateLink,
    detailLink,
    onDelete,
}) => {
    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                onDelete();
            },
        });
    };

    return (
        <Space size="large">
            {showDetail && (
                <Link href={detailLink}>
                    <EyeOutlined className="action-button__icon" />
                </Link>
            )}
            {showUpdate && (
                <Link href={updateLink}>
                    <EditOutlined className="action-button__icon" />
                </Link>
            )}
            {showDelete && (
                <DeleteOutlined
                    onClick={handleDelete}
                    className="action-button__icon"
                />
            )}
        </Space>
    );
};

export default ActionButton;
