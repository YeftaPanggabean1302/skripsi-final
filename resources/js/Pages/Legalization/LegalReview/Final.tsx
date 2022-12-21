import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";
import * as yup from "yup";

type FormFinalLegalReview = {
    upload_file: string;
    additional_file?: string[];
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
    additional_file: yup.array(yup.string().nullable()),
});

const formItemLayoutWithLabel = {
    wrapperCol: { span: 24 },
};
const formItemLayoutWithOutLabel = {
    wrapperCol: { span: 24 },
};

const yupSync = createYupSync(schema);

const Final = (props: TPropsLegalReviewFinalProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const { error } = props;

    const onSubmit = ({ additional_file, ...rest }) => {
        const payload = {
            ...rest,
            ...(additional_file?.length &&
                additional_file.reduce((a, c, i) => {
                    a[`additional_file_${i + 1}`] = c;
                    return a;
                }, {})),
        };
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
                                                accept=".pdf"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form.Item>
                            <Form.Item>
                                <Row gutter={20}>
                                    <Col>
                                        <div style={{ width: "185px" }}>
                                            <Typography.Text
                                                style={{ lineHeight: "32px" }}
                                            >
                                                Lampiran Pendukung
                                            </Typography.Text>
                                        </div>
                                    </Col>
                                    <Col>
                                        <Form.Item>
                                            <Form.List name="additional_file">
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(
                                                            (field, i) => (
                                                                <Form.Item
                                                                    key={
                                                                        field.key
                                                                    }
                                                                    {...(i === 0
                                                                        ? formItemLayoutWithLabel
                                                                        : formItemLayoutWithOutLabel)}
                                                                    {...(error
                                                                        ?.errors[
                                                                        `additional_file_{
                                                                field.name + 1
                                                            }`
                                                                    ] && {
                                                                        validateStatus:
                                                                            "error",
                                                                        help: error
                                                                            ?.errors[
                                                                            `additional_file_{
                                                                    field.name +
                                                                    1
                                                                }`
                                                                        ],
                                                                    })}
                                                                    required
                                                                >
                                                                    <Form.Item
                                                                        {...field}
                                                                        name={
                                                                            field.name
                                                                        }
                                                                        noStyle
                                                                        rules={[
                                                                            yupSync(
                                                                                String(
                                                                                    field.name,
                                                                                ),
                                                                            ),
                                                                        ]}
                                                                    >
                                                                        <UploadTemplateInput
                                                                            module="legal-review"
                                                                            prefix="final-files"
                                                                            placeholder="Tambah File"
                                                                            accept=".pdf"
                                                                        />
                                                                    </Form.Item>
                                                                </Form.Item>
                                                            ),
                                                        )}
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
                                                                    }}
                                                                >
                                                                    + Tambah
                                                                    File
                                                                </Button>
                                                            </Form.Item>
                                                        )}
                                                    </>
                                                )}
                                            </Form.List>
                                        </Form.Item>
                                    </Col>
                                </Row>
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
