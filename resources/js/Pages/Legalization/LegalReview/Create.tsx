import React from "react";
import { Button, Row, Form, Space, Input, Select } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import { Route } from "@/Enums/Route";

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
        setServerError(error, (key, obj) =>
            form.setFields([
                {
                    name: key,
                    errors: [obj.message],
                },
            ]),
        );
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
                title="Tambah Legal Review"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Legal Review", href: Route.LegalReview },
                    { label: "Tambah Legal Review", href: null },
                ]}
            >
                <Container title="Tambah Legal Review">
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
                        <Form.Item label="No Memo DSP ">
                            <Select />
                        </Form.Item>
                        <Form.Item label="Nomor / Judul Proposal">
                            <Input />
                        </Form.Item>
                        <Form.Item label="Perihal">
                            <Input.TextArea rows={4} />
                        </Form.Item>
                        <Form.Item label="Lampiran Draft PKS">
                            <Select />
                        </Form.Item>
                        <Form.Item label="Lampiran Legal Review">
                            <Select />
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
