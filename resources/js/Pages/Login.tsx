import React from "react";
import { Row, Form, Button, Col, Typography, Checkbox } from "antd";
import { CheckboxChangeEvent } from "antd/es/checkbox";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm, Controller } from "react-hook-form";
import { Inertia } from "@inertiajs/inertia";
import { Head } from "@inertiajs/inertia-react";

import "../../css/login.css";

import { useLoading } from "../Modules/Common";
import { useServerError, setServerError } from "../Utils/error";
import {
    clearRememberedUser,
    getRememberedUser,
    rememberUser,
} from "../Utils/utils";
import { EndpointRoute } from "../Enums/Route";
import ControlledTextInput from "../Components/Form/ControlledInputs/ControlledTextInput";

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

const Login = (): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();

    const rememberedUser = getRememberedUser();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        setValue,
    } = useForm<TFormLogin>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            username: rememberedUser?.username || "",
            password: rememberedUser?.password || "",
            remember: rememberedUser?.remember || false,
        },
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);

        clearRememberedUser();

        if (data.remember) {
            rememberUser(data);
        }

        return Inertia.post(EndpointRoute.Login, data, {
            onError: (data) => {
                setIsLoading(false);
            },
        });
    });

    const onChangeRemberMe = (e: CheckboxChangeEvent) => {
        setValue("remember", e.target.checked);
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setIsLoading(false);
        setServerError(error, setError);
    });

    return (
        <>
            <Head title="Login" />
            <Row style={{ width: "100vw", minHeight: "100vh" }}>
                <Col
                    sm={0}
                    xs={0}
                    lg={10}
                    style={{ backgroundColor: "#0054C7" }}
                >
                    <Row
                        justify="center"
                        align="middle"
                        style={{ height: "100%", flexDirection: "column" }}
                    >
                        <Row justify="center" align="middle">
                            <img src="/images/smi-logo.svg" />
                            <Typography.Title
                                className="wkwk"
                                level={2}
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
                            <Col lg={18} md={20} sm={24}>
                                <Typography.Title
                                    level={4}
                                    style={{
                                        color: "#ffffff",
                                        textAlign: "center",
                                        marginTop: "2rem",
                                        padding: "0 3.5rem",
                                    }}
                                >
                                    Sistem Manajemen Program Tanggung Jawab
                                    Sosial Lingkungan (SMPTJSL)
                                </Typography.Title>
                            </Col>
                        </Row>
                        <Row justify="center">
                            <img
                                className="login-illustration-image"
                                src="/images/login-illustration.svg"
                                style={{ marginTop: "5rem" }}
                                alt=""
                            />
                        </Row>
                    </Row>
                </Col>
                <Col sm={24} xs={24} lg={14} style={{}}>
                    <Row
                        justify="center"
                        align="middle"
                        style={{ height: "100%", flexDirection: "column" }}
                    >
                        <Row justify="center">
                            <Typography.Title
                                level={3}
                                style={{ fontWeight: "bold" }}
                            >
                                Login Ke Sistem
                            </Typography.Title>
                        </Row>
                        <Row justify="center" style={{ width: "100%" }}>
                            <Col lg={10} xs={20} sm={15}>
                                <Form
                                    labelAlign="left"
                                    colon={false}
                                    layout="vertical"
                                    style={{ width: "100%" }}
                                    onFinish={onSubmit}
                                >
                                    <ControlledTextInput
                                        control={control}
                                        disabled={isLoading}
                                        name="username"
                                        label="Username"
                                        placeholder="Username"
                                    />
                                    <ControlledTextInput
                                        type="password"
                                        disabled={isLoading}
                                        control={control}
                                        name="password"
                                        label="Password"
                                        placeholder="Password"
                                    />
                                    <Controller
                                        name="remember"
                                        control={control}
                                        render={({ field }) => {
                                            return (
                                                <Checkbox
                                                    disabled={isLoading}
                                                    onChange={onChangeRemberMe}
                                                    name={field.name}
                                                    checked={field.value}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    Ingat Saya
                                                </Checkbox>
                                            );
                                        }}
                                    />
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        loading={isLoading}
                                        disabled={!isValid || isLoading}
                                        style={{
                                            width: "100%",
                                            background: "#0054C7",
                                            color: "white",
                                            fontWeight: "bold",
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
