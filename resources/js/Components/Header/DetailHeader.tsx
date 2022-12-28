import { Col, Row, Space, Tag, Typography } from "antd";
import React from "react";

type DetailHeaderProps = {
    status: string;
    tagColor: string;
    tagLabel: string;
    actions?: React.ReactElement;
    extra?: React.ReactNode;
};

const DetailHeader = ({
    status,
    tagLabel,
    tagColor,
    actions,
    extra,
}: DetailHeaderProps) => {
    return (
        <Row
            justify="space-between"
            align="middle"
            style={{ width: "100%", rowGap: "8px" }}
            gutter={{ sm: 8, lg: 0 }}
        >
            <Col span={24} lg={{ span: "auto" }}>
                <Row gutter={[8, 8]} align="middle">
                    <Col span={24} lg={{ span: "auto" }}>
                        <Space size={0}>
                            <Typography.Text type="secondary">
                                {status}
                            </Typography.Text>
                            <Tag
                                color={tagColor}
                                style={{
                                    marginLeft: "0.75rem",
                                }}
                            >
                                {tagLabel}
                            </Tag>
                        </Space>
                    </Col>
                    {extra && (
                        <Col span={24} lg={{ span: "auto" }}>
                            {extra}
                        </Col>
                    )}
                </Row>
            </Col>
            {console.log(actions)}
            {(Array.isArray(actions?.props.children)
                ? actions.props.children.some((e) => e)
                : actions.props.children) && (
                <Col
                    span={24}
                    lg={{ span: "auto" }}
                    style={{ display: "flex", minHeight: "0" }}
                >
                    <Space>{actions}</Space>
                </Col>
            )}
        </Row>
    );
};

export default DetailHeader;
