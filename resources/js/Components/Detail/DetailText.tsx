import { Col, Row, Typography } from "antd";
import React from "react";

interface DetailTextProps {
    title: string | React.ReactNode;
    value: string | React.ReactNode;
    isItalic?: boolean;
}

const DetailText: React.FC<DetailTextProps> = ({
    title,
    value,
    isItalic = false,
}) => {
    return (
        <Row justify="start" align="middle">
            <Col xl={3}>
                <p className="label">{title}</p>
            </Col>
            <Col xl={10}>
                <Typography.Text type="secondary" italic={isItalic}>
                    {value}
                </Typography.Text>
            </Col>
        </Row>
    );
};

export default DetailText;
