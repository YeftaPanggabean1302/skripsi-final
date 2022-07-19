import { Link } from "@inertiajs/inertia-react";
import { Button, Checkbox, Col, Input, Popover, Row, Typography } from "antd";
import React from "react";
import { FilterFilled, PlusOutlined } from "@ant-design/icons";
import classNames from "classnames";

export interface DataTableMenuProps {
    handleSearch: (text: string) => void;
    createDataLink?: string;
    totalSelectedItems: number;
    bulkComponent: React.ReactNode;
    content?: React.ReactNode;
    hideFilter?: boolean;
    isFilterActive: boolean;
}

const DataTableMenu: React.FC<DataTableMenuProps> = ({
    hideFilter = false,
    handleSearch,
    createDataLink,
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
                justify={createDataLink ? "space-between" : "start"}
                align="middle"
                className="data-table-menu__top-container"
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
                    <Col span={8}>
                        <Input.Search
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Input Search Text"
                            size="large"
                        />
                    </Col>
                )}

                <Col offset={12}>
                    {createDataLink && (
                        <Button
                            type="primary"
                            className="data-table-menu__add-button"
                        >
                            <Link href={createDataLink}>
                                <PlusOutlined className="data-table-menu__add-button__icon" />
                                Add New
                            </Link>
                        </Button>
                    )}
                </Col>
            </Row>
        </>
    );
};

export default DataTableMenu;
