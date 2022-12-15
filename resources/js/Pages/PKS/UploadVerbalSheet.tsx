import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import { useForm } from "react-hook-form";

import ContainerForm from "@/Components/Form/Components/Container";
import { Inertia } from "@inertiajs/inertia";

import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { Route } from "@/Enums/Route";
import { docFileType, useLoading } from "@/Modules/Common";
import { TDataFinalUploadPKSForm } from "@/Modules/PKS";
import { TUserInfo } from "@/Modules/User";
import { setServerError, useServerError } from "@/Utils/error";
import { Typography } from "antd";
import React from "react";
import * as yup from "yup";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TDataFinalUploadPKSForm> = yup.object().shape({
    upload_file: yup.string(),
});

type UploadVerbalSheetProps = {
    id: string;
    user: TUserInfo;
    download_template_verbal: string;
};

const UploadVerbalSheet = (props: UploadVerbalSheetProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();

    const { handleSubmit, control, setError } =
        useForm<TDataFinalUploadPKSForm>({
            mode: "onChange",
            resolver: yupResolver(schema),
        });

    const handleUploadVerbalSheet = handleSubmit((pks) => {
        setIsLoading(true);

        return Inertia.post(`${Route.PKS}/${props?.id}/upload-verbal`, pks, {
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
                        label: "Upload Lembar Verbal",
                        href: null,
                    },
                ]}
            >
                <ContainerForm title="Upload Lembar Verbal">
                    <Form
                        labelCol={{ span: 24 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={handleUploadVerbalSheet}
                        layout="vertical"
                        disabled={isLoading}
                    >
                        <Row gutter={20}>
                            <Col>
                                <Form.Item
                                    label="Upload Lembar Verbal"
                                    required
                                >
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
                                    prefix="pks"
                                    accept={docFileType}
                                    fileVersion={1}
                                />
                            </Col>
                        </Row>

                        <Row justify="start">
                            <Space>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={isLoading}
                                >
                                    Simpan
                                </Button>
                                <Button type="ghost" onClick={handleCancel}>
                                    Batalkan
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </ContainerForm>
            </MainContent>
        </Main>
    );
};

export default UploadVerbalSheet;
