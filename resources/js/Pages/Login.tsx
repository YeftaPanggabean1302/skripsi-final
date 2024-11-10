import React, { useEffect } from "react";
import { Row, Form, Button, Col, Typography, Space, Checkbox } from "antd";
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
            <Row
                style={{
                    width: "100vw",
                    minHeight: "100vh",
                    backgroundImage: "url('/images/Background-2.png')",
                    backgroundColor: "rgba(0,0,0,0.6)",
                }}
            >
                <div className="auth-inner">
                    <Col xs={24} sm={24} md={18} lg={18}>
                        <Row
                            justify="center"
                            align="middle"
                            style={{ height: "100%" }}
                        >
                            <Row justify="center" style={{ marginTop: "1rem" }}>
                                <img src="/images/logo_smi.png" alt="" />
                            </Row>
                            <Row justify="center">
                                <Typography.Title
                                    level={2}
                                    style={{
                                        fontWeight: "bold",
                                        fontSize: "48",
                                        marginTop: "0.25rem",
                                        padding: "0.25rem",
                                    }}
                                >
                                    Selamat Datang
                                </Typography.Title>
                                <Typography.Title
                                    level={4}
                                    style={{
                                        fontSize: "24",
                                        margin: "0.1rem",
                                        padding: "0.25rem",
                                        textAlign: "center",
                                    }}
                                >
                                    di Sistem Manajemen Tanggung Jawab {"\n"}
                                    Sosial dan Lingkungan
                                </Typography.Title>
                            </Row>
                            <Row justify="center" style={{ width: "100%" }}>
                                <Col lg={18} xs={24} sm={18}>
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
                                                rememberedUser?.remember ||
                                                false,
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
                                            Login
                                        </Button>
                                    </Form>
                                </Col>
                            </Row>
                        </Row>
                    </Col>
                    {/*  <Col lg={6} md={6} hidden-sm hidden-xs> */}
                    <Col lg={6} md={6}>
                        <Row
                            style={{
                                padding: "10%",
                                justifyItems: "center",
                                marginTop: 20,
                            }}
                        >
                            <img src="/images/logo_app.png" alt="" />
                        </Row>
                    </Col>
                </div>
            </Row>
        </>
    );
};

export default Login;
