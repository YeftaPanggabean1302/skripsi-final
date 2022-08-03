import DownOutlined from "@ant-design/icons/DownOutlined";
import { Button, Dropdown, Space } from "antd";
import React from "react";

interface BulkActionProps {
    bulkActionMenu: React.ReactElement<
        any,
        string | React.JSXElementConstructor<any>
    >;
}

const BulkAction: React.FC<BulkActionProps> = ({ bulkActionMenu }) => {
    return (
        <Dropdown overlay={bulkActionMenu} trigger={["click"]}>
            <Button>
                <Space>
                    Actions
                    <DownOutlined />
                </Space>
            </Button>
        </Dropdown>
    );
};

export default BulkAction;
