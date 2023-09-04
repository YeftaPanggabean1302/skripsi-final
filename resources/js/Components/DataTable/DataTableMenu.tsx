import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Checkbox,
    Col,
    Input,
    Row,
    Typography,
    Space,
    Drawer,
} from "antd";
import React, { useState } from "react";
import PlusOutlined from "@ant-design/icons/PlusOutlined";
import classNames from "classnames";
import Select, { DefaultOptionType } from "antd/lib/select";
import ButtonFilter from "../Button/ButtonFilter";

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
    const [open, setOpen] = useState(false);
    const hasSelected = totalSelectedItems > 0;

    const showFilter = !hideFilter && !hasSelected;

    const showDrawer = () => {
        setOpen(true);
    };

    const onClose = () => {
        setOpen(false);
    };

    return (
        <>
            <Row
                align="middle"
                className={classNames({
                    "data-table-menu__no-filter": !showFilter,
                })}
                style={{ rowGap: "16px" }}
            >
                <Col span={24} className="hidden-lg">
                    <Row justify="end" style={{ gap: "8px" }}>
                        {(extra || showFilter) && (
                            <Col>
                                <ButtonFilter size="large" onClick={showDrawer}>
                                    Pilih filter
                                </ButtonFilter>
                            </Col>
                        )}
                        {sync && (
                            <Col>
                                <Button
                                    onClick={() => syncHandler && syncHandler()}
                                    type="primary"
                                    style={{
                                        backgroundColor: "#1890FF",
                                        border: 0,
                                    }}
                                >
                                    <img
                                        src="/images/sync-icon.svg"
                                        alt="sync"
                                        style={{ marginRight: "12px" }}
                                    />
                                    {syncText ? syncText : "Sync Semua"}
                                </Button>
                            </Col>
                        )}
                        {createDataLink && (
                            <Col>
                                <Button type="primary" size="large">
                                    <Link href={createDataLink}>
                                        <PlusOutlined className="data-table-menu__add-button__icon" />
                                        {createDataText || "Add New"}
                                    </Link>
                                </Button>
                            </Col>
                        )}
                    </Row>
                </Col>

                <Col span={24} lg={{ span: 6 }}>
                    <Row>
                        {hasSelected && (
                            <Col span={24}>
                                <Checkbox checked />
                                <Typography.Text className="data-table-menu__selected-title">
                                    {`${totalSelectedItems} Item Selected`}
                                </Typography.Text>
                                {bulkComponent}
                            </Col>
                        )}

                        {!hasSelected && (
                            <Col span={24}>
                                <Input.Search
                                    onChange={(e) =>
                                        handleSearch(e.target.value)
                                    }
                                    placeholder="Pencarian data"
                                    style={{ maxWidth: "100%" }}
                                    allowClear
                                    size="large"
                                />
                            </Col>
                        )}
                    </Row>
                </Col>

                <Col
                    span={24}
                    lg={{ span: 18 }}
                    className="visible-lg"
                    style={{ display: "none" }}
                >
                    <Space
                        direction="horizontal"
                        style={{ justifyContent: "end", width: "100%" }}
                        className="table-header"
                    >
                        {showFilter && (
                            <Select
                                onChange={onChangeFilter}
                                allowClear
                                options={optionsFilter}
                                style={{ minWidth: "10rem", height: "40px" }}
                                placeholder={
                                    <React.Fragment>
                                        <img src="/images/filter-icon.svg" />
                                        &nbsp; {filterText}
                                    </React.Fragment>
                                }
                            />
                        )}

                        {extra}
                        {sync && (
                            <Button
                                onClick={() => syncHandler && syncHandler()}
                                type="primary"
                                style={{
                                    backgroundColor: "#1890FF",
                                    height: "40px",
                                    border: 0,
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
                            <Button
                                type="primary"
                                style={{
                                    height: "40px",
                                }}
                            >
                                <Link href={createDataLink}>
                                    <PlusOutlined className="data-table-menu__add-button__icon" />
                                    {createDataText || "Add New"}
                                </Link>
                            </Button>
                        )}
                    </Space>
                </Col>
            </Row>
            <Drawer
                title="Pilih Filter"
                placement="bottom"
                closable={false}
                onClose={onClose}
                visible={open}
            >
                <Space
                    direction="vertical"
                    style={{ justifyContent: "end", width: "100%" }}
                    className="table-drawer"
                    size="large"
                >
                    {showFilter && (
                        <Select
                            onChange={onChangeFilter}
                            allowClear
                            options={optionsFilter}
                            style={{ width: "100%", height: "40px" }}
                            placeholder={
                                <React.Fragment>
                                    <img src="/images/filter-icon.svg" />
                                    &nbsp; {filterText}
                                </React.Fragment>
                            }
                        />
                    )}
                    {extra}
                </Space>
            </Drawer>
        </>
    );
};

export default DataTableMenu;
