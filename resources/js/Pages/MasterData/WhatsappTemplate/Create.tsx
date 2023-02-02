import React from "react";
import { Button, Checkbox, Form, Input, Row, Space } from "antd";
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
import ZenContainer from "@/Components/Container/ZenContainer";

const schema: yup.SchemaOf<TFormWhatsappTemplate> = yup.object().shape({
    name: yup.string().required("Field Nama wajib diisi"),
    namespace: yup.string().required("Field Namespace wajib diisi"),
    is_active: yup.boolean().default(false),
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
                    <Form
                        form={form}
                        colon={false}
                        onFinish={onSubmit}
                        layout="vertical"
                        disabled={isLoading}
                        initialValues={{
                            is_active: true,
                        }}
                    >
                        <ZenContainer title="Tambah Whatsapp Template">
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

                            <Form.Item
                                name="is_active"
                                rules={[yupSync("is_active")]}
                                valuePropName="checked"
                            >
                                <Checkbox>Aktif</Checkbox>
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
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default CreatePage;
