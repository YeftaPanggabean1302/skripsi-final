import React, { useState } from "react";
import {
    Row,
    Input,
    Form,
    Button,
    Checkbox,
    Col,
    Typography,
    Space,
} from "antd";
import { Blank } from "../Layouts/Blank";
import { EndpointRoute } from "../Enums/Route";
import ControlledTextInput from "../Components/Form/ControlledInputs/ControlledTextInput";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { Inertia } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/inertia-react";
import { ErrorType, useLoading } from "../Modules/Common";
import { setServerError } from "../Utils/utils";

type TFormLogin = { email: string; password: string };

const schema: yup.SchemaOf<TFormLogin> = yup.object().shape({
    email: yup.string().required("Field Key wajib diisi"),
    password: yup.string().required("Field Nama wajib diisi"),
});

const Login = ({ status }): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
    } = useForm<TFormLogin>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        return Inertia.post(EndpointRoute.Login, data, {
            onSuccess: (success) => {
                setIsLoading(false);
            },
            onError: (data) => {
                setIsLoading(false);
            },
        });
    });

    const error = usePage().props.error as ErrorType;
    React.useEffect(() => {
        setServerError(error, setError);
    }, [error]);

    return (
        <Blank title="Login">
            <Row
                justify="center"
                style={{
                    width: "100%",
                }}
            >
                <Row
                    className="detail-card"
                    justify="center"
                    style={{
                        height: "max-content",
                        padding: "3rem",
                    }}
                >
                    <Col>
                        <Typography.Title
                            style={{
                                fontSize: 24,
                                textAlign: "center",
                                marginBottom: "40px",
                            }}
                        >
                            Welcome
                        </Typography.Title>
                        <Form
                            labelCol={{ span: 8 }}
                            labelAlign="left"
                            wrapperCol={{ span: 16 }}
                            colon={false}
                            style={{ width: "100%" }}
                            onFinish={onSubmit}
                        >
                            <ControlledTextInput
                                control={control}
                                name="email"
                                label="Email"
                                placeholder="Masukkan Nama"
                            />

                            <ControlledTextInput
                                type="password"
                                control={control}
                                name="password"
                                label="Password"
                                placeholder="Masukkan Key"
                            />

                            <Row justify="end">
                                <Space>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        disabled={!isValid || isLoading}
                                    >
                                        Submit
                                    </Button>
                                </Space>
                            </Row>
                        </Form>
                    </Col>
                </Row>
            </Row>
        </Blank>
    );
};

export default Login;
