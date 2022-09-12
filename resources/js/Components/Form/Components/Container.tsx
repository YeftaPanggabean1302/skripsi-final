import React from "react";
import { Row, Typography, Col } from "antd";

type Props = {
    title: string;
    children: any;
};

const Container = ({ title, children }: Props) => {
    return (
        <Row
            className="container-form"
            justify="center"
            style={{ flexDirection: "column", marginTop: "1rem" }}
        >
            <Row className="container-form-title">
                <Typography.Title level={5}>{title}</Typography.Title>
            </Row>
            <Col
                xl={{ offset: 6, span: 12 }}
                md={{ offset: 4, span: 10 }}
                sm={24}
                style={{
                    paddingTop: "2rem",
                    paddingBottom: "2rem",
                }}
            >
                {children}
            </Col>
        </Row>
    );
};

export default Container;
