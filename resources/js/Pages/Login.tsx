import React, { useEffect } from "react";
import { Row, Button, Col, Typography, Space, Checkbox } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Head } from "@inertiajs/inertia-react";

import "../../css/login.css";

import { useLoading } from "@/Modules/Common";
import { useServerFormError } from "@/Utils/error";
import {
    clearRememberedUser,
    getRememberedUser,
    rememberUser,
} from "@/Utils/utils";
import { EndpointRoute } from "@/Enums/Route";
import { Input } from "antd";

const Login = (): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const rememberedUser = getRememberedUser();

    // Handle Server Validation Errors

    useEffect(() => {
        let timeout;
        if (process.env.MIX_SESSION_LIFETIME) {
            timeout = setTimeout(() => {
                window.location.reload();
            }, Number(process.env.MIX_SESSION_LIFETIME) * 60 * 1000);
        }

        return () => {
            clearTimeout(timeout);
        };
    }, []);
    return (
        <>
            <Head title="Login" />
            <Row
                style={{
                    width: "100vw",
                    minHeight: "100vh",
                    backgroundImage: "url('/images/Background-2.png')",
                    backgroundColor: "rgba(0,0,0,0.6)",
                }}
            >
                <div className="auth-inner">
                    <Row>
                        <Col xs={24} sm={24} md={18} lg={18}>
                            <Row
                                justify="center"
                                align="middle"
                                style={{ height: "100%" }}
                            >
                                <Row
                                    justify="center"
                                    style={{ marginTop: "1rem" }}
                                >
                                    <img src="/images/logo_smi.png" alt="" />
                                </Row>
                                <Row justify="center">
                                    <Typography.Title
                                        level={2}
                                        style={{
                                            fontWeight: "bold",
                                            fontSize: "48",
                                            marginTop: "0.25rem",
                                            padding: "1rem",
                                        }}
                                    >
                                        Selamat Datang
                                    </Typography.Title>
                                    <Typography.Title
                                        level={4}
                                        style={{
                                            fontSize: "24",
                                            margin: "0.5rem",
                                            padding: "0.5rem",
                                            marginTop: "-2.5rem",
                                            textAlign: "center",
                                        }}
                                    >
                                        {[
                                            "di Sistem Manajemen Tanggung Jawab",
                                            "Sosial dan Lingkungan",
                                        ].join("\n")}
                                    </Typography.Title>
                                </Row>
                                <Row justify="center" style={{ width: "100%" }}>
                                    <Col lg={18} xs={24} sm={18}>
                                        <Button
                                            className="button-submit"
                                            size="large"
                                            type="primary"
                                            htmlType="submit"
                                            loading={isLoading}
                                            disabled={isLoading}
                                            style={{
                                                width: "100%",
                                            }}
                                        >
                                            <a href="/saml2/46BDF8E4-E492-42CD-80AB-BCE5CB954EC0/login">
                                                Login
                                            </a>
                                        </Button>
                                    </Col>
                                </Row>
                            </Row>
                        </Col>
                        <Col lg={6} md={6} hidden-sm hidden-xs>
                            <Row justify="center" style={{ marginTop: "5rem" }}>
                                <img src="/images/logo_app.png" alt="" />
                            </Row>
                        </Col>
                    </Row>
                </div>
            </Row>
        </>
    );
};

export default Login;
