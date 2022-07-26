import { Link } from "@inertiajs/inertia-react";
import { Button, Checkbox, Col, Input, Popover, Row, Typography, Space } from "antd";
import React from "react";
import { FilterFilled, PlusOutlined } from "@ant-design/icons";
import classNames from "classnames";

export interface DataTableMenuProps {
    handleSearch: (text: string) => void;
    createDataLink?: string;
    sync?: boolean;
    syncHandler?: () => void;
    totalSelectedItems: number;
    bulkComponent?: React.ReactNode;
    content?: React.ReactNode;
    hideFilter?: boolean;
    isFilterActive: boolean;
}

const DataTableMenu: React.FC<DataTableMenuProps> = ({
    hideFilter = false,
    handleSearch,
    sync,
    createDataLink,
    syncHandler,
    totalSelectedItems,
    bulkComponent,
    content,
    isFilterActive,
}) => {
    const hasSelected = totalSelectedItems > 0;

    const [visible, setVisible] = React.useState(false);

    const handleVisibleChange = (newVisible: boolean) => {
        setVisible(newVisible);
    };

    const showFilter = !hideFilter && !hasSelected;

    return (
        <>
            <Row
                justify={createDataLink ? "end" : "start"}
                align="middle"
                className={classNames("data-table-menu__top-container", {
                    "data-table-menu__no-filter": !showFilter,
                })}
                gutter={[8, 8]}
            >
                {hasSelected && (
                    <Col>
                        <Checkbox checked />
                        <Typography.Paragraph className="data-table-menu__selected-title">
                            {`${totalSelectedItems} Item Selected`}
                        </Typography.Paragraph>
                        {bulkComponent}
                    </Col>
                )}

                {showFilter && (
                    <Col span={1}>
                        <Popover
                            style={{ marginRight: 10 }}
                            placement="bottomLeft"
                            content={content}
                            title="Filter By"
                            trigger="click"
                            visible={visible}
                            onVisibleChange={handleVisibleChange}
                            arrowPointAtCenter
                        >
                            <FilterFilled
                                className={classNames(
                                    "data-table-menu__top-container__filter",
                                    {
                                        filter__active: isFilterActive,
                                    }
                                )}
                            />
                        </Popover>
                    </Col>
                )}

                {!hasSelected && (
                    <Col
                        xs={{ span: showFilter ? 23 : 24 }}
                        xl={{ span: 8 }}
                        style={{ paddingLeft: showFilter ? "22px" : 0 }}
                    >
                        <Input.Search
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Input Search Text"
                            size="large"
                        />
                    </Col>
                )}

                <Col xl={{ offset: 9 }}>
                    <Space direction="horizontal" >
                        {sync && (
                            <Button 
                                onClick={()=> syncHandler && syncHandler()} 
                                type="primary" 
                                style={{
                                    backgroundColor: '#1890FF',
                                }}>
                                <img src="/images/sync-icon.svg" alt="sync" style={{marginRight: '12px'}} />
                                Sync
                            </Button>
                        )}
                        {createDataLink && (
                            <Button type="primary">
                                <Link href={createDataLink}>
                                    <PlusOutlined className="data-table-menu__add-button__icon" />
                                    Add New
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
