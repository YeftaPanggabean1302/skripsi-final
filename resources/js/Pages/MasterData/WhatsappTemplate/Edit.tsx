import React from "react";
import { Button, Row, Form, Space, Input } from "antd";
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

const schema: yup.SchemaOf<TFormWhatsappTemplate> = yup.object().shape({
    name: yup.string().required("Field Nama wajib diisi"),
    namespace: yup.string().required("Field Namespace wajib diisi"),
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
                    <ContainerForm title="Edit Whatsapp Template">
                        <Form
                            form={form}
                            labelAlign="left"
                            colon={false}
                            onFinish={onSubmit}
                            initialValues={{
                                name: data.data.name,
                                namespace: data.data.namespace,
                            }}
                            layout="vertical"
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
                                        loading={isLoading}
                                    >
                                        Ubah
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

export default EditPage;
