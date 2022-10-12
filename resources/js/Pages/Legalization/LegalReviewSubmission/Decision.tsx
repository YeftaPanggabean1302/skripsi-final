import React from "react";
import { Button, Row, Form, Space, Select, Input } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { commonFileType, useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import {
    decisions,
    EDecision,
    TDataApprovalLegalReviewSubmission,
} from "@/Modules/LegalReviewSubmission";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import * as yup from "yup";
import { createYupSync } from "@/Utils/utils";

type TPropsLegalReviewDecisionProps = {
    id: number;
};

const schema: yup.SchemaOf<TDataApprovalLegalReviewSubmission> = yup
    .object()
    .shape({
        approve: yup.string().required("Field Keputusan wajib diisi"),
        upload_file: yup.string().required("Field Lampiran wajib diisi"),
        notes: yup.string().required("Field Feedback wajib diisi"),
    });

const yupSync = createYupSync(schema);

const Decision = (props: TPropsLegalReviewDecisionProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const decision = Form.useWatch("approve", form);

    const onSubmit = (form) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.LegalReviewSubmission}/${props.id}${EndpointRoute.LegalReviewSubmissionApproval}`,
            form,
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
        Inertia.replace(`${Route.LegalReviewSubmission}/${props.id}`);
    };

    return (
        <>
            <Main
                title="Pengajuan Legal Review"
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
                    { label: "Decision", href: null },
                ]}
            >
                <Container title="Keputusan Pengajuan Legal Review">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                    >
                        <Form.Item
                            label="Keputusan"
                            name="approve"
                            rules={[yupSync]}
                        >
                            <Select
                                placeholder="Pilih"
                                options={decisions.map((decision) => ({
                                    value: decision,
                                    label: decision,
                                }))}
                            />
                        </Form.Item>
                        {decision === EDecision.Feedback && (
                            <Form.Item
                                label="Feedback"
                                name="notes"
                                rules={[yupSync]}
                            >
                                <Input.TextArea />
                            </Form.Item>
                        )}
                        <Form.Item
                            label="Lampiran"
                            name="upload_file"
                            rules={[yupSync]}
                        >
                            <UploadTemplateInput
                                accept={commonFileType}
                                module="legal-review-submission"
                                error=""
                                label=""
                                placeholder="Upload File"
                                // TODO: replace placeholder with actual template url
                                templateUrl="placeholder"
                            />
                        </Form.Item>
                        <Row justify="start">
                            <Space>
                                <Button
                                    type="ghost"
                                    disabled={isLoading}
                                    onClick={handleCancel}
                                >
                                    Batalkan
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

export default Decision;
