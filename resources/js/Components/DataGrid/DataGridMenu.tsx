import { Link } from "@inertiajs/inertia-react";
import { Button, Checkbox, Col, Dropdown, Input, Popover, Row, Typography, Menu } from "antd";
import React from "react";
import { FilterFilled, DownOutlined, PlusOutlined } from "@ant-design/icons";
import classNames from "classnames";

export interface DataTableMenuProps {
    handleSearch: (text: string) => void;
    createDataLink?: string;
    createDataText?: string;
    totalSelectedItems: number;
    bulkComponent?: React.ReactNode;
    content?: React.ReactNode;
    hideFilter?: boolean;
    isFilterActive: boolean;
    menu?: React.ReactElement<any, string | React.JSXElementConstructor<any>>
}

const DataTableMenu: React.FC<DataTableMenuProps> = ({
    hideFilter = false,
    handleSearch,
    createDataLink,
    totalSelectedItems,
    bulkComponent,
    content,
    createDataText,
    isFilterActive,
    menu,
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
                justify="start"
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

                {!hasSelected && (
                    <Col
                        xs={{ span: showFilter ? 23 : 24 }}
                        xl={{ span: 8 }}
                    >
                        <Input.Search
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Input Search Text"
                        />
                    </Col>
                )}

                {showFilter && (
                    <Dropdown overlay={menu} placement="bottomLeft" trigger={['click']}>
                        <Button type="ghost" style={{paddingLeft: '10px'}}>
                            <img src="/images/filter-icon.svg" alt="" />
                            <Typography.Text style={{marginRight: '10px'}}>
                                Role
                            </Typography.Text>
                            <DownOutlined />
                        </Button>
                    </Dropdown>
                )}

                <Col xl={{ offset: 10 }}>
                    {createDataLink && (
                        <Button type="primary">
                            <Link href={createDataLink}>
                                <PlusOutlined className="data-table-menu__add-button__icon" />
                                {createDataText || 'Add New'}
                            </Link>
                        </Button>
                    )}
                </Col>
            </Row>
        </>
    );
};

export default DataTableMenu;
