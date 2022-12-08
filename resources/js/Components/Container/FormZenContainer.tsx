import React from "react";
import { Col, Form, Row, Typography } from "antd";

const FormZenContainer = ({ children, footer, title, form }) => {
    return (
        <Form
            form={form}
            colon={false}
            layout="vertical"
            style={{ border: "1px solid #DADADA", borderRadius: 2 }}
        >
            <Row
                justify="space-between"
                align="middle"
                style={{
                    borderBottom: "1px solid #DADADA",
                    padding: "0 1.5rem",
                }}
            >
                <div
                    style={{
                        color: "#01058A",
                        fontWeight: "500",
                        marginBottom: 0,
                        lineHeight: "1rem",
                        fontSize: "1rem",
                        padding: "1rem 0",
                    }}
                >
                    {title}
                </div>
            </Row>
            <Row
                style={{
                    padding: "4.75rem 1rem 0 1.5rem",
                }}
            >
                <Col xl={{ offset: 6, span: 12 }}>
                    {children}
                    <div
                        style={{
                            padding: "0 2.5rem 4.75rem 0",
                        }}
                    >
                        {footer}
                    </div>
                </Col>
            </Row>
        </Form>
    );
};

export default FormZenContainer;
