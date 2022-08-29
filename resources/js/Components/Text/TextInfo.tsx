import { Row, Col, Typography } from "antd";
import React from "react";
import Label from "./Label";

interface ITextInfoProps {
    title: string;
    value: React.ReactNode;
}

const TextInfo: React.FC<ITextInfoProps> = ({ title, value }) => {
    return (
        <Row>
            <Col md={{ span: 7 }}>
                <Label>{title}</Label>
            </Col>
            <Col md={{ span: 12 }}>
                <Typography.Text>{value}</Typography.Text>
            </Col>
        </Row>
    );
};

export default TextInfo;
