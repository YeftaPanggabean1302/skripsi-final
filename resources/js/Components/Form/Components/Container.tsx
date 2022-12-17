import React from "react";
import { Row, Typography, Col } from "antd";

type Props = {
    title: string;
    children: React.ReactNode;
    size?: "md" | "lg";
};

const Container = ({ title, children, size = "md" }: Props) => {
    const spanSize = size === "md" ? 12 : 24;

    return (
        <Row
            className="container-form"
            justify="center"
            style={{ flexDirection: "column" }}
        >
            <Row className="container-form-title">
                <Typography.Text
                    style={{
                        color: "var(--blue-primary-1)",
                        fontSize: "16px",
                        lineHeight: "1",
                    }}
                >
                    {title}
                </Typography.Text>
            </Row>
            <Col
                xl={{ offset: 6, span: spanSize }}
                md={{ offset: 3, span: 18 }}
                xs={{ offset: 2, span: 20 }}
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
