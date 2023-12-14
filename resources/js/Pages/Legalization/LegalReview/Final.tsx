import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { allFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { CloseOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Input, Row, Space, Typography } from "antd";
import React from "react";
import * as yup from "yup";

type FormFinalLegalReview = {
    upload_file: string;
    additional_files?: string[];
};
type ErrorResponse = {
    errors: Partial<FormFinalLegalReview>;
};
type TPropsLegalReviewFinalProps = {
    error: ErrorResponse | null;
    id: number;
};

const schema: yup.SchemaOf<FormFinalLegalReview> = yup.object().shape({
    upload_file: yup.string().required("Field Upload Final wajib diisi"),
    additional_files: yup.array(
        yup
            .object()
            .shape({
                label: yup.string().required("Field label wajib diisi"),
                file: yup.string().required("Field file wajib diisi"),
            })
            .nullable(),
    ),
});

const yupSync = createYupSync(schema);

const Final = (props: TPropsLegalReviewFinalProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (payload) => {
        setIsLoading(true);
        Inertia.post(`${EndpointRoute.LegalReviewFinal}/${props.id}`, payload, {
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
            <Main title="Legal Review">
                <MainContent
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
                    <Form form={form} colon={false} onFinish={onSubmit}>
                        <ZenContainer title="Upload Legal Review Final">
                            <Form.Item>
                                <Row gutter={20}>
                                    <Col>
                                        <div style={{ width: "185px" }}>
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
                                    </Col>
                                    <Col>
                                        <Form.Item
                                            name="upload_file"
                                            noStyle
                                            rules={[yupSync("upload_file")]}
                                        >
                                            <UploadTemplateInput
                                                module="legal-review"
                                                prefix="final"
                                                placeholder="Tambah File"
                                                accept={allFileType}
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form.Item>
                            <Form.Item>
                                <Form.Item>
                                    <Form.List name="additional_files">
                                        {(fields, { add, remove }) => (
                                            <>
                                                <Row>
                                                    {fields.map((field, i) => (
                                                        <Col
                                                            span={24}
                                                            key={field.key}
                                                        >
                                                            <Row gutter={20}>
                                                                <Col>
                                                                    <div
                                                                        style={{
                                                                            width: "185px",
                                                                        }}
                                                                    >
                                                                        <Form.Item
                                                                            {...field}
                                                                            name={[
                                                                                field.name,
                                                                                "label",
                                                                            ]}
                                                                            rules={[
                                                                                yupSync(
                                                                                    String(
                                                                                        field.name,
                                                                                    ),
                                                                                ),
                                                                            ]}
                                                                            required
                                                                        >
                                                                            <Input placeholder="Nama dokumen" />
                                                                        </Form.Item>
                                                                    </div>
                                                                </Col>
                                                                <Col>
                                                                    <Form.Item
                                                                        required
                                                                    >
                                                                        <Form.Item
                                                                            {...field}
                                                                            name={[
                                                                                field.name,
                                                                                "file",
                                                                            ]}
                                                                            noStyle
                                                                            rules={[
                                                                                yupSync(
                                                                                    String(
                                                                                        field.name,
                                                                                    ),
                                                                                ),
                                                                            ]}
                                                                        >
                                                                            <Row justify="space-between">
                                                                                <Col>
                                                                                    <UploadTemplateInput
                                                                                        module="legal-review"
                                                                                        prefix="final-files"
                                                                                        placeholder="Tambah File"
                                                                                        accept={
                                                                                            allFileType
                                                                                        }
                                                                                    />
                                                                                </Col>
                                                                                <Col
                                                                                    style={{
                                                                                        marginLeft:
                                                                                            "-15px",
                                                                                    }}
                                                                                >
                                                                                    <Button
                                                                                        onClick={() =>
                                                                                            remove(
                                                                                                i,
                                                                                            )
                                                                                        }
                                                                                        danger
                                                                                    >
                                                                                        <CloseOutlined />
                                                                                    </Button>
                                                                                </Col>
                                                                            </Row>
                                                                        </Form.Item>
                                                                    </Form.Item>
                                                                </Col>
                                                            </Row>
                                                        </Col>
                                                    ))}
                                                    {fields.length < 10 && (
                                                        <Form.Item noStyle>
                                                            <Button
                                                                type="dashed"
                                                                onClick={() =>
                                                                    add(
                                                                        undefined,
                                                                        fields.length,
                                                                    )
                                                                }
                                                                style={{
                                                                    width: "133.83px",
                                                                    marginLeft:
                                                                        "205px",
                                                                }}
                                                            >
                                                                + Tambah File
                                                            </Button>
                                                        </Form.Item>
                                                    )}
                                                </Row>
                                            </>
                                        )}
                                    </Form.List>
                                </Form.Item>
                            </Form.Item>
                            <Row justify="start">
                                <Space>
                                    <Button
                                        type="ghost"
                                        disabled={isLoading}
                                        onClick={handleCancel}
                                    >
                                        Batal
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
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default Final;
