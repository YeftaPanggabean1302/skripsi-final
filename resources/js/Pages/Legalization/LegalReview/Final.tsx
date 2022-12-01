import Container from "@/Components/Form/Components/Container";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Form, Row, Space, Typography } from "antd";
import React from "react";
import * as yup from "yup";

type TPropsLegalReviewFinalProps = {
    id: number;
};

const schema: yup.SchemaOf<any> = yup.object().shape({
    upload_file: yup.string().required("Field Upload Final wajib diisi"),
});

const yupSync = createYupSync(schema);

const Final = (props: TPropsLegalReviewFinalProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(`${EndpointRoute.LegalReviewFinal}/${props.id}`, data, {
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
        Inertia.visit(`${Route.LegalReview}/${props.id}`);
    };

    return (
        <>
            <Main
                title="Legal Review"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    {
                        label: "Legal Review",
                        href: Route.LegalReview,
                    },
                    {
                        label: "Detail Legal Review",
                        href: `${Route.LegalReview}/${props.id}`,
                    },
                    {
                        label: "Upload Legal Review Final",
                        href: null,
                    },
                ]}
            >
                <Container title="Upload Legal Review Final">
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        onFinish={onSubmit}
                    >
                        <Form.Item>
                            <Space size="large" style={{ width: "100%" }}>
                                <div>
                                    <Typography.Text>
                                        Upload Legal Review Final{" "}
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
                                <Form.Item
                                    name="upload_file"
                                    noStyle
                                    rules={[yupSync("upload_file")]}
                                >
                                    <UploadTemplateInput
                                        module="legal-review"
                                        placeholder="Tambah File"
                                        accept=".pdf"
                                    />
                                </Form.Item>
                                <Form.Item
                                    name="additional_file_1"
                                    noStyle
                                >
                                    <UploadTemplateInput
                                        module="legal-review"
                                        placeholder="File tambahan 1"
                                        accept=".pdf"
                                    />
                                </Form.Item>
                                <Form.Item
                                    name="additional_file_2"
                                    noStyle
                                >
                                    <UploadTemplateInput
                                        module="legal-review"
                                        placeholder="File tambahan 2"
                                        accept=".pdf"
                                    />
                                </Form.Item>
                            </Space>
                        </Form.Item>
                        <Row justify="start">
                            <Space>
                                <Button
                                    type="ghost"
                                    disabled={isLoading}
                                    onClick={handleCancel}
                                >
                                    Kembali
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

export default Final;
