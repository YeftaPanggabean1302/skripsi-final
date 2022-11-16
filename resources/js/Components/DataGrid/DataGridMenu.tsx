import { Link } from "@inertiajs/inertia-react";
import { Button, Checkbox, Col, Input, Row, Typography, Space } from "antd";
import React from "react";
import PlusOutlined from "@ant-design/icons/PlusOutlined";
import classNames from "classnames";
import Select, { DefaultOptionType } from "antd/lib/select";

export interface DataTableMenuProps {
    handleSearch: (text: string) => void;
    createDataLink?: string;
    createDataText?: string;
    totalSelectedItems: number;
    bulkComponent?: React.ReactNode;
    hideFilter?: boolean;
    filterText?: string;
    onChangeFilter?: (value: string) => void;
    optionsFilter?: DefaultOptionType[];
}

const DataTableMenu: React.FC<DataTableMenuProps> = ({
    hideFilter = false,
    handleSearch,
    createDataLink,
    totalSelectedItems,
    bulkComponent,
    createDataText,
    filterText,
    onChangeFilter,
    optionsFilter,
}) => {
    const hasSelected = totalSelectedItems > 0;

    const showFilter = !hideFilter && !hasSelected;

    return (
        <>
            <Row
                justify="space-between"
                align="middle"
                className={classNames("data-table-menu__top-container", {
                    "data-table-menu__no-filter": !showFilter,
                })}
            >
                <Row>
                    <Space>
                        {hasSelected && (
                            <Col>
                                <Checkbox checked />
                                <Typography.Paragraph className="data-table-menu__selected-title">
                                    {`${totalSelectedItems} Item Selected`}
                                </Typography.Paragraph>
                                {bulkComponent}
                            </Col>
                        )}

                        {!hasSelected && (
                            <Input.Search
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder="Pencarian data"
                                style={{ width: "15rem" }}
                                allowClear
                                size="large"
                            />
                        )}

                        {showFilter && (
                            <Select
                                placeholder={filterText}
                                onChange={onChangeFilter}
                                style={{ minWidth: "10rem" }}
                                allowClear={true}
                                options={optionsFilter}
                            />
                        )}
                    </Space>
                </Row>

                <Col xl={{ offset: 10 }}>
                    {createDataLink && (
                        <Button type="primary">
                            <Link href={createDataLink}>
                                <PlusOutlined className="data-table-menu__add-button__icon" />
                                {createDataText || "Add New"}
                            </Link>
                        </Button>
                    )}
                </Col>
            </Row>
        </>
    );
};

export default DataTableMenu;
