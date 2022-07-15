import { Link } from "@inertiajs/inertia-react";
import { Button, Col, Input, Row } from "antd";
import React from "react";
import { PlusOutlined } from "@ant-design/icons";

export interface DataTableMenuProps {
    handleSearch: (text: string) => void;
    createDataLink: string;
    hasSelected: boolean;
    bulkComponent: React.ReactNode;
}

const DataTableMenu: React.FC<DataTableMenuProps> = ({
    handleSearch,
    createDataLink,
    hasSelected,
    bulkComponent,
}) => {
    return (
        <Row justify="space-between" style={{ marginTop: 24 }} gutter={[8, 8]}>
            <Col>
                <Input.Search
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Search"
                    size="large"
                />
            </Col>
            <Col>
                {hasSelected && bulkComponent}

                <Button type="primary" style={{ marginLeft: "10px" }}>
                    <Link href={createDataLink}>
                        <PlusOutlined />
                        Tambah Data
                    </Link>
                </Button>
            </Col>
        </Row>
    );
};

export default DataTableMenu;
