import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import { useForm } from "react-hook-form";

import { Inertia } from "@inertiajs/inertia";
import ContainerForm from "@/Components/Form/Components/Container";

import { Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { TDataFinalUploadPKSForm } from "@/Modules/PKS";
import { setServerError, useServerError } from "@/Utils/error";
import { Typography } from "antd";
import React from "react";
import * as yup from "yup";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

const schema: yup.SchemaOf<TDataFinalUploadPKSForm> = yup.object().shape({
    upload_file: yup.string().required("File Wajib Diisi"),
});

type PKSFinalUploadProps = {
    id: string;
    options: Array<string>;
};

const PKSFinalUpload = (props: PKSFinalUploadProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();

    const { handleSubmit, control, setError } =
        useForm<TDataFinalUploadPKSForm>({
            mode: "onChange",
            resolver: yupResolver(schema),
        });

    const handleUploadFormPKSFinal = handleSubmit((pks) => {
        setIsLoading(true);

        return Inertia.post(`${Route.PKS}/${props?.id}/upload-final`, pks, {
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
        Inertia.get(`${Route.PKS}/${props?.id}`);
    };

    return (
        <Main title="Perjanjian Kerjasama">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar PKS",
                        href: Route.PKS,
                    },
                    {
                        label: "Detail PKS",
                        href: `${Route.PKS}/${props?.id}`,
                    },
                    {
                        label: "Upload PKS Final",
                        href: `${Route.PKS}/${props?.id}/upload-final`,
                    },
                ]}
            >
                <Form
                    colon={false}
                    onFinish={handleUploadFormPKSFinal}
                    layout="vertical"
                    disabled={isLoading}
                >
                    <ZenContainer title="Upload PKS Final">
                        <Row gutter={20}>
                            <Col>
                                <Form.Item label="Upload PKS Final" required>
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
                                    module="pks"
                                    prefix="final"
                                    fileVersion={1}
                                    accept=".pdf"
                                />
                            </Col>
                        </Row>

                        <Space>
                            <Button
                                type="ghost"
                                className="btn-outline"
                                onClick={handleCancel}
                            >
                                Batal
                            </Button>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={isLoading}
                            >
                                Kirim
                            </Button>
                        </Space>
                    </ZenContainer>
                </Form>
            </MainContent>
        </Main>
    );
};

export default PKSFinalUpload;
