import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";

import * as yup from "yup";

import ContainerForm from "@/Components/Form/Components/Container";

import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { allFileType, useLoading } from "@/Modules/Common";
import { useServerFormError } from "@/Utils/error";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";

interface IFormDocumentCompletion {
    attachment: string;
}

const schema: yup.SchemaOf<IFormDocumentCompletion> = yup.object().shape({
    attachment: yup.string().required("Field Upload FPKK Final wajib diisi"),
});

const yupSync = createYupSync(schema);

type FPKKDocumentCompletionProps = {
    id: string;
};

const FPKKDocumentCompletion = (props: FPKKDocumentCompletionProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const handleSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.FPKK}/${props.id}${EndpointRoute.DocumentCompletionFPKK}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleCancel = () => {
        Inertia.replace(`${Route.FPKK}/${props.id}`);
    };

    return (
        <>
            <Main title="Formulir Persetujuan Kegiatan Kesekretariatan">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar FPKK", href: Route.FPKK },
                        {
                            label: "Detail FPKK",
                            href: `${Route.FPKK}/${props?.id}`,
                        },
                        { label: "Upload Final", href: null },
                    ]}
                >
                    <ContainerForm title="Upload FPKK Document Hasil Persetujuan">
                        <Form
                            labelCol={{ span: 24 }}
                            labelAlign="left"
                            colon={false}
                            style={{ width: "100%" }}
                            onFinish={handleSubmit}
                            form={form}
                            layout="vertical"
                        >
                            <Row gutter={20} align="middle">
                                <Col>
                                    <Form.Item label="Document Hasil Persetujuan">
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
                                    <Form.Item
                                        name="attachment"
                                        rules={[yupSync("attachment")]}
                                    >
                                        <UploadFileInput
                                            placeholder="Tambah File"
                                            label=""
                                            module="fpkk"
                                            prefix="document-completion"
                                            error=""
                                            accept={allFileType}
                                        />
                                    </Form.Item>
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
                                        disabled={isLoading}
                                    >
                                        Kirim
                                    </Button>
                                </Space>
                            </Row>
                        </Form>
                    </ContainerForm>
                </MainContent>
            </Main>
        </>
    );
};

export default FPKKDocumentCompletion;
