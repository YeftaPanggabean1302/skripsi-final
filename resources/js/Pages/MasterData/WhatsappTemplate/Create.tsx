import React from "react";
import { Button, Form, Input, Row, Space } from "antd";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import ContainerForm from "@/Components/Form/Components/Container";
import { TFormWhatsappTemplate } from "@/Modules/WhatsappTemplate";
import { EndpointRoute, Route } from "@/Enums/Route";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TFormWhatsappTemplate> = yup.object().shape({
    name: yup.string().required("Field Nama wajib diisi"),
    namespace: yup.string().required("Field Namespace wajib diisi"),
});

const yupSync = createYupSync(schema);

const CreatePage = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateWhatsappTemplate, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, (key, obj) =>
            form.setFields([
                {
                    name: key,
                    errors: [obj.message],
                },
            ]),
        );
    });

    const handleCancel = () => {
        Inertia.visit(Route.WhatsappTemplate);
    };

    return (
        <>
            <Main title="Tambah Whatsapp Template">
                <MainContent
                    breadcrumbs={[
                        { label: "Master Data", href: null },
                        {
                            label: "Daftar Whatsapp Template",
                            href: Route.WhatsappTemplate,
                        },
                        {
                            label: "Tambah Whatsapp Template",
                            href: Route.CreateWhatsappTemplate,
                        },
                    ]}
                >
                    <ContainerForm title="Tambah Whatsapp Template">
                        <Form
                            form={form}
                            labelAlign="left"
                            colon={false}
                            onFinish={onSubmit}
                            layout="vertical"
                            disabled={isLoading}
                        >
                            <Form.Item
                                rules={[yupSync("name")]}
                                label="Nama"
                                name="name"
                            >
                                <Input placeholder="Masukkan Nama" />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("namespace")]}
                                label="Namespace"
                                name="namespace"
                            >
                                <Input placeholder="Masukkan Namespace" />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        disabled={isLoading}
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
        </>
    );
};

export default CreatePage;
