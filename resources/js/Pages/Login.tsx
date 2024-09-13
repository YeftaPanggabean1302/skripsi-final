import React, { useEffect } from "react";
import { Row, Button, Col, Typography, Space } from "antd";
import { Head } from "@inertiajs/inertia-react";

import "../../css/login.css";

import { useLoading } from "@/Modules/Common";

const Login = (): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    return (
        <>
            <Head title="Login" />
            <Row style={{ width: "100vw", minHeight: "100vh" }}>
                <Col
                    sm={0}
                    xs={0}
                    lg={10}
                    style={{ backgroundColor: "var(--blue-primary-1)" }}
                >
                    <Row
                        justify="center"
                        align="middle"
                        style={{ height: "100%", flexDirection: "column" }}
                    >
                        <Space align="center" direction="vertical" size={24}>
                            <Row
                                justify="center"
                                align="middle"
                                style={{ width: "157px", height: "50px" }}
                            >
                                <img
                                    src="/images/smi-logo.svg"
                                    style={{ height: "100%" }}
                                />
                                <Typography.Title
                                    level={4}
                                    style={{
                                        color: "#ffffff",
                                        margin: 0,
                                        marginBottom: "0 !important",
                                        marginLeft: "1rem",
                                    }}
                                >
                                    SMI TJSL
                                </Typography.Title>
                            </Row>
                            <Row justify="center">
                                <Col span={24}>
                                    <Typography.Title
                                        level={4}
                                        style={{
                                            color: "#ffffff",
                                            textAlign: "center",
                                            maxWidth: "22rem",
                                        }}
                                    >
                                        Sistem Manajemen Program Tanggung Jawab
                                        Sosial Lingkungan (SMPTJSL)
                                    </Typography.Title>
                                </Col>
                            </Row>
                        </Space>
                        <Row justify="center">
                            <img
                                className="login-illustration-image"
                                src="/images/login-illustration.svg"
                                style={{ marginTop: "140px" }}
                                alt=""
                            />
                        </Row>
                    </Row>
                </Col>
                <Col sm={24} xs={24} lg={14}>
                    <Row
                        justify="center"
                        align="middle"
                        style={{ height: "100%", flexDirection: "column" }}
                    >
                        <Row justify="center">
                            <Typography.Title
                                level={3}
                                style={{
                                    fontWeight: "bold",
                                    fontSize: "22px",
                                    marginBottom: "48px",
                                }}
                            >
                                Login Ke Sistem
                            </Typography.Title>
                        </Row>
                        <Row justify="center" style={{ width: "100%" }}>
                            <Col lg={10} xs={20} sm={15}>
                                <Button
                                    size="large"
                                    type="primary"
                                    htmlType="submit"
                                    style={{
                                        width: "100%",
                                    }}
                                >
                                    <a href="/saml2/46bdf8e4-e492-42cd-80ab-bce5cb954ec0 /login">
                                        Login
                                    </a>
                                </Button>
                            </Col>
                        </Row>
                        <Row justify="center" style={{ marginTop: "5rem" }}>
                            <img src="/images/smi.png" alt="" />
                        </Row>
                    </Row>
                </Col>
            </Row>
        </>
    );
};

export default Login;
