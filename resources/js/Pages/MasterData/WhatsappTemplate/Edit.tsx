import React from "react";
import { Button, Row, Form, Space, Input, Checkbox } from "antd";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import { Route, EndpointRoute } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { useServerError, setServerError } from "@/Utils/error";
import ContainerForm from "@/Components/Form/Components/Container";
import {
    TFormWhatsappTemplate,
    TPropsWhatsappTemplate,
} from "@/Modules/WhatsappTemplate";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

const schema: yup.SchemaOf<TFormWhatsappTemplate> = yup.object().shape({
    name: yup.string().required("Field Nama wajib diisi"),
    namespace: yup.string().required("Field Namespace wajib diisi"),
    is_active: yup.boolean().default(false),
});

const yupSync = createYupSync(schema);

const EditPage = ({ data }: TPropsWhatsappTemplate) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (payload) => {
        setIsLoading(true);
        Inertia.put(
            `${EndpointRoute.UpdateWhatsappTemplate}/${data.data.id}`,
            payload,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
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
        Inertia.visit(`${Route.WhatsappTemplate}/${data.data.id}`);
    };

    return (
        <>
            <Main title="Edit Whatsapp Template">
                <MainContent
                    breadcrumbs={[
                        { label: "Master Data", href: null },
                        {
                            label: "Daftar Whatsapp Template",
                            href: Route.WhatsappTemplate,
                        },
                        { label: "Edit Whatsapp Template", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        onFinish={onSubmit}
                        initialValues={{
                            name: data.data.name,
                            namespace: data.data.namespace,
                            is_active: data.data.is_active,
                        }}
                        layout="vertical"
                    >
                        <ZenContainer title="Edit Whatsapp Template">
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
                                        loading={isLoading}
                                    >
                                        Ubah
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

export default EditPage;
