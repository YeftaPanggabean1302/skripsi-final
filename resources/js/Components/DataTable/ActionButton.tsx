import { DeleteOutlined, EditOutlined, EyeOutlined } from "@ant-design/icons";
import { Link } from "@inertiajs/inertia-react";
import { Space, Modal } from "antd";
import React from "react";
import { ExclamationCircleFilled } from "@ant-design/icons";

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
            title: "Are you sure delete this task?",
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
