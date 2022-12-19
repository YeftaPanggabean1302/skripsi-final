import { Main } from "@/Layouts/Main";
import { Button, Col, Form, Row, Space } from "antd";

import ContainerForm from "@/Components/Form/Components/Container";
import { Inertia } from "@inertiajs/inertia";

import { Route } from "@/Enums/Route";
import { pdfFileType, useLoading } from "@/Modules/Common";
import { useServerFormError } from "@/Utils/error";
import { Typography } from "antd";
import React from "react";
import * as yup from "yup";
import { TDataFinalUploadBastForm } from "@/Modules/BAST";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TDataFinalUploadBastForm> = yup.object().shape({
    attachment: yup.string().required("File Wajib Diisi"),
    rab: yup.string().required("Field RAB Wajib Diisi"),
    receipt: yup.string().required("Field Kuitansi Wajib Diisi"),
    accountBook: yup.string().required("Field Buku tabungan Wajib Diisi"),
    invoice: yup.string(),
});

type BastFinalUploadProps = {
    id: string;
};

const yupSync = createYupSync(schema);

const BastFinalUpload = (props: BastFinalUploadProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const handleUploadFormBastFinal = (bast) => {
        setIsLoading(true);

        return Inertia.post(`${Route.BAST}/final/${props?.id}`, bast, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleCancel = () => {
        Inertia.get(`${Route.BAST}/${props?.id}`);
    };

    return (
        <Main title="Berita Acara Serah Terima">
            <MainContent
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: Route.BAST },
                    {
                        label: "Detail BAST",
                        href: `${Route.BAST}/${props.id}`,
                    },
                    { label: "Upload BAST Final", href: null },
                ]}
            >
                <ContainerForm title="Upload BAST Final">
                    <Form
                        form={form}
                        labelCol={{ span: 24 }}
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={handleUploadFormBastFinal}
                        disabled={isLoading}
                    >
                        <Space direction="vertical">
                            <Row gutter={20}>
                                <Col>
                                    <div style={{ width: "160px" }}>
                                        <Typography.Text>
                                            Upload BAST Final{" "}
                                            <Typography.Text type="danger">
                                                *
                                            </Typography.Text>
                                        </Typography.Text>
                                        <div>
                                            <Typography.Text type="secondary">
                                                (Sudah ditandatangani)
                                            </Typography.Text>
                                        </div>
                                    </div>
                                </Col>

                                <Col style={{ width: "210px" }}>
                                    <Form.Item
                                        name="attachment"
                                        rules={[yupSync("attachment")]}
                                    >
                                        <UploadFileInput
                                            module="basts"
                                            prefix="basts"
                                            placeholder="Tambah File"
                                            fileVersion={1}
                                            accept={pdfFileType}
                                            noStyle
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={20}>
                                <Col>
                                    <div style={{ width: "160px" }}>
                                        <Typography.Text>
                                            RAB{" "}
                                            <Typography.Text type="danger">
                                                *
                                            </Typography.Text>
                                        </Typography.Text>
                                    </div>
                                </Col>
                                <Col style={{ width: "210px" }}>
                                    <Form.Item
                                        name="rab"
                                        rules={[yupSync("rab")]}
                                    >
                                        <UploadFileInput
                                            module="basts"
                                            prefix="rab"
                                            placeholder="Tambah File"
                                            fileVersion={1}
                                            accept={pdfFileType}
                                            noStyle
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={20}>
                                <Col>
                                    <div style={{ width: "160px" }}>
                                        <Typography.Text>
                                            Buku Rekening{" "}
                                            <Typography.Text type="danger">
                                                *
                                            </Typography.Text>
                                        </Typography.Text>
                                    </div>
                                </Col>
                                <Col style={{ width: "210px" }}>
                                    <Form.Item
                                        name="accountBook"
                                        rules={[yupSync("accountBook")]}
                                    >
                                        <UploadFileInput
                                            module="basts"
                                            prefix="account-book"
                                            placeholder="Tambah File"
                                            fileVersion={1}
                                            accept={pdfFileType}
                                            noStyle
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={20}>
                                <Col>
                                    <div style={{ width: "160px" }}>
                                        <Typography.Text>
                                            Kuitansi{" "}
                                            <Typography.Text type="danger">
                                                *
                                            </Typography.Text>
                                        </Typography.Text>
                                    </div>
                                </Col>
                                <Col style={{ width: "210px" }}>
                                    <Form.Item
                                        name="receipt"
                                        rules={[yupSync("receipt")]}
                                    >
                                        <UploadFileInput
                                            module="basts"
                                            prefix="receipt"
                                            placeholder="Tambah File"
                                            fileVersion={1}
                                            accept={pdfFileType}
                                            noStyle
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={20}>
                                <Col>
                                    <div style={{ width: "160px" }}>
                                        <Typography.Text>
                                            Invoice
                                        </Typography.Text>
                                    </div>
                                </Col>
                                <Col style={{ width: "210px" }}>
                                    <Form.Item
                                        name="invoice"
                                        rules={[yupSync("invoice")]}
                                    >
                                        <UploadFileInput
                                            module="basts"
                                            prefix="invoice"
                                            placeholder="Tambah File"
                                            fileVersion={1}
                                            accept={pdfFileType}
                                            noStyle
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Space>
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

export default BastFinalUpload;
