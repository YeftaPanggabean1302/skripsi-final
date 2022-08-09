import React from "react";
import { Card, Row, Typography, Dropdown, Menu, Button } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { TDataRole } from "../Entity/Role";

type Props = {
    data: TDataRole;
    deleteHandler: (data: TDataRole) => void;
    editHandler: (data: TDataRole) => void;
    detailHandler: (data: TDataRole) => void;
};

const CardItemRole = ({
    data,
    deleteHandler,
    editHandler,
    detailHandler,
}: Props) => {
    const menu = (
        <Menu
            items={[
                {
                    label: "Detail",
                    key: "0",
                    onClick: () => detailHandler(data),
                },
                {
                    label: "Edit",
                    key: "1",
                    onClick: () => editHandler(data),
                },
                {
                    label: "Delete",
                    key: "2",
                    onClick: () => deleteHandler(data),
                    danger: true,
                },
            ]}
        />
    );

    return (
        <Card>
            <Row justify="space-between" align="middle" style={{ padding: 0 }}>
                <Typography.Title level={5} style={{ color: "#333333" }}>
                    {data?.name}
                </Typography.Title>
                <Dropdown overlay={menu} trigger={["click"]}>
                    <Button type="text">
                        Action
                        <DownOutlined />
                    </Button>
                </Dropdown>
            </Row>
            <ul style={{ marginTop: "1rem", padding: 0, paddingLeft: "1rem" }}>
                {data?.permissions?.map((permission, index) => {
                    if (index > 8) return;
                    return index <= 7 ? (
                        <li key={permission.id}>{permission.name}</li>
                    ) : (
                        <li key={permission.id}>...</li>
                    );
                })}
            </ul>
            {data?.permissions?.length === 0 && (
                <Typography.Text type="secondary">
                    Tidak ada permission
                </Typography.Text>
            )}
        </Card>
    );
};

export default CardItemRole;
