import { Link } from "@inertiajs/inertia-react";
import { Button, Checkbox, Col, Input, Row, Typography, Space } from "antd";
import React from "react";
import PlusOutlined from "@ant-design/icons/PlusOutlined";
import classNames from "classnames";
import Select, { DefaultOptionType } from "antd/lib/select";

export interface DataTableMenuProps {
    handleSearch: (text: string) => void;
    createDataLink?: string;
    sync?: boolean;
    syncHandler?: () => void;
    totalSelectedItems?: number;
    bulkComponent?: React.ReactNode;
    hideFilter?: boolean;
    filterText?: string;
    onChangeFilter?: (value: string) => void;
    optionsFilter?: DefaultOptionType[];
    createDataText?: string;
    syncText?: string;
    extra?: React.ReactNode;
}

const DataTableMenu: React.FC<DataTableMenuProps> = ({
    hideFilter = false,
    handleSearch,
    sync,
    createDataLink,
    syncHandler,
    totalSelectedItems,
    bulkComponent,
    filterText,
    onChangeFilter,
    optionsFilter,
    createDataText,
    syncText,
    extra,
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
                                allowClear={true}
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

                        {extra}
                    </Space>
                </Row>

                <Col>
                    <Space direction="horizontal">
                        {sync && (
                            <Button
                                onClick={() => syncHandler && syncHandler()}
                                type="primary"
                                style={{
                                    backgroundColor: "#1890FF",
                                }}
                            >
                                <img
                                    src="/images/sync-icon.svg"
                                    alt="sync"
                                    style={{ marginRight: "12px" }}
                                />
                                {syncText ? syncText : "Sync Semua"}
                            </Button>
                        )}
                        {createDataLink && (
                            <Button type="primary">
                                <Link href={createDataLink}>
                                    <PlusOutlined className="data-table-menu__add-button__icon" />
                                    {createDataText || "Add New"}
                                </Link>
                            </Button>
                        )}
                    </Space>
                </Col>
            </Row>
        </>
    );
};

export default DataTableMenu;
