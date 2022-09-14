import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

import ContainerForm from "@/Components/Form/Components/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";

// TODO change data
const schema: yup.SchemaOf<any> = yup.object().shape({
    upload_file: yup.string().required("Field FPKK wajib diisi"),
});

const UploadFinalPage = (props) => {
    const { data } = props;

    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
        // TODO change type data
    } = useForm<any>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        clearErrors();
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateSector, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(Route.Sectors);
    };

    const handleUploadFPKKFinal = () => {};

    return (
        <>
            <Main
                title="Formulir Persetujan Kegiatan Kesekretariatan"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar FPKK", href: Route.FPKK },
                    {
                        label: "Detail FPKK",
                        href: `${Route.FPKK}/detail/${data?.id}`,
                    },
                ]}
            >
                <ContainerForm title="Upload FPKK Final">
                    <Form
                        labelCol={{ span: 24 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={handleUploadFPKKFinal}
                        layout="vertical"
                    >
                        <Row gutter={20} align="middle">
                            <Col>
                                <Form.Item label="Upload FPKK Final" required>
                                    <Typography.Text
                                        type="secondary"
                                        style={{
                                            marginBottom: "10px",
                                            marginTop: "-3px",
                                            display: "block",
                                        }}
                                    >
                                        (Sudah Ditandatangani)
                                    </Typography.Text>
                                </Form.Item>
                            </Col>

                            <Col>
                                <ControlledFileInput
                                    placeholder="Tambah File"
                                    label=""
                                    control={control}
                                    name="upload_file"
                                    labelCol={{ xs: 24 }}
                                    module="upload_file"
                                    prefix="fpkk"
                                    fileVersion={1}
                                />
                            </Col>
                        </Row>

                        <Row justify="start">
                            <Space>
                                <Button type="ghost" onClick={handleCancel}>
                                    Kembali
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid || isLoading}
                                >
                                    Kirim
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </ContainerForm>
            </Main>
        </>
    );
};

export default UploadFinalPage;
