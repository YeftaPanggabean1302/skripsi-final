import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import Container from "@/Components/Form/Components/Container";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { allFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space, Typography } from "antd";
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
        Inertia.post(
            `${EndpointRoute.LegalReviewSubmissionFinal}/${props.id}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleCancel = () => {
        Inertia.visit(`${Route.LegalReviewSubmission}/${props.id}`);
    };

    return (
        <>
            <Main title="Pengajuan Legal Review">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        {
                            label: "Pengajuan Legal Review",
                            href: Route.LegalReviewSubmission,
                        },
                        {
                            label: "Detail Pengajuan Legal Review",
                            href: `${Route.LegalReviewSubmission}/${props.id}`,
                        },
                        {
                            label: "Upload Pengajuan Legal Review Final",
                            href: null,
                        },
                    ]}
                >
                    <Form form={form} colon={false} onFinish={onSubmit}>
                        <ZenContainer title="Upload Pengajuan Legal Review Final">
                            <Form.Item>
                                <Row gutter={20}>
                                    <Col>
                                        <div>
                                            <Typography.Text>
                                                Upload Pengajuan Legal Review
                                                Final{" "}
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
                                                prefix="final"
                                                module="legal-review-submission"
                                                placeholder="Tambah File"
                                                accept={allFileType}
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form.Item>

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
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default Final;
