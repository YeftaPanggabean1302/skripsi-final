import React from "react";
import {
    Button,
    Row,
    Form,
    Space,
    Col,
    Input,
    Select,
    Upload,
    Typography,
} from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import { TDataFormProposal } from "@/Modules/Proposals";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";

const Create = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post("EndpointRoute.CreateLegalReview", data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleDraft = async () => {
        form.validateFields();

        setIsLoading(true);
        const data = form.getFieldsValue();
        Inertia.put("EndpointRoute.DraftLegalReview", data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    return (
        <>
            <Main
                title="Tambah BAST"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: Route.LegalReview },
                    { label: "Tambah BAST", href: null },
                ]}
            >
                <Container title="Tambah BAST">
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <Form.Item label="Nomor">
                            <Input />
                        </Form.Item>
                        <Form.Item label="Nomor / Judul Proposal">
                            <Select />
                        </Form.Item>
                        <Form.Item label="Penerima Bantuan">
                            <Input />
                        </Form.Item>
                        <Form.Item label="Pihak Kedua">
                            <Input />
                        </Form.Item>
                        <Form.Item>
                            <Space align="center" size="large">
                                <Typography.Text style={{ cursor: "default" }}>
                                    Lampiran BAST
                                </Typography.Text>
                                <UploadFileInput
                                    module="bast"
                                    error=""
                                    label=""
                                    placeholder="Tambah File"
                                    help={undefined}
                                    style={{
                                        margin: 0,
                                    }}
                                />
                            </Space>
                        </Form.Item>

                        <Row justify="start">
                            <Space>
                                <Button type="ghost" onClick={handleDraft}>
                                    Simpan
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={isLoading}
                                >
                                    Kirim
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </Container>
            </Main>
        </>
    );
};

export default Create;
