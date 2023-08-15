import React, { useEffect } from "react";
import { Row, Form, Button, Col, Typography, Checkbox, Space } from "antd";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import { Head } from "@inertiajs/inertia-react";

import "../../css/login.css";

import { useLoading } from "@/Modules/Common";
import { useServerFormError } from "@/Utils/error";
import {
    clearRememberedUser,
    createYupSync,
    getRememberedUser,
    rememberUser,
} from "@/Utils/utils";
import { EndpointRoute } from "@/Enums/Route";
import { Input } from "antd";

type TFormLogin = {
    username: string;
    password: string;
    remember: boolean;
};

const schema: yup.SchemaOf<TFormLogin> = yup.object().shape({
    username: yup.string().required("Field username wajib diisi"),
    password: yup.string().required("Field password wajib diisi"),
    remember: yup.bool(),
});

const yupSync = createYupSync(schema);

const Login = (): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const rememberedUser = getRememberedUser();

    const onSubmit = (data: TFormLogin) => {
        setIsLoading(true);

        clearRememberedUser();

        if (data.remember) {
            rememberUser(data);
        }

        return Inertia.post(EndpointRoute.Login, data, {
            onSuccess: (data) => {
                if (data.props.error) setIsLoading(false);
            },
            onError: (data) => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerFormError(form);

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
                                <Form
                                    form={form}
                                    labelAlign="left"
                                    colon={false}
                                    layout="vertical"
                                    style={{ width: "100%" }}
                                    initialValues={{
                                        username:
                                            rememberedUser?.username || "",
                                        password:
                                            rememberedUser?.password || "",
                                        remember:
                                            rememberedUser?.remember || false,
                                    }}
                                    onFinish={onSubmit}
                                    disabled={isLoading}
                                >
                                    <Form.Item
                                        rules={[yupSync("username")]}
                                        name="username"
                                        label="Username"
                                    >
                                        <Input placeholder="Username" />
                                    </Form.Item>
                                    <Form.Item
                                        rules={[yupSync("password")]}
                                        name="password"
                                        label="Password"
                                    >
                                        <Input.Password placeholder="Password" />
                                    </Form.Item>
                                    <Form.Item
                                        rules={[yupSync("remember")]}
                                        name="remember"
                                        valuePropName="checked"
                                    >
                                        <Checkbox disabled={isLoading}>
                                            Ingat Saya
                                        </Checkbox>
                                    </Form.Item>
                                    <Button
                                        size="large"
                                        type="primary"
                                        htmlType="submit"
                                        loading={isLoading}
                                        disabled={isLoading}
                                        style={{
                                            width: "100%",
                                        }}
                                    >
                                        Login
                                    </Button>
                                </Form>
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
