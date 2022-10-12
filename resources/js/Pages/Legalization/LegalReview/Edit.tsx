import React from "react";
import { Button, Row, Form, Space, Input, Select, Anchor } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { docFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import * as yup from "yup";
import {
    TDataLegalReviewDetail,
    TFormLegalReview,
} from "@/Modules/LegalReview";
import { createYupSync } from "@/Utils/utils";

interface IEditLegalReviewProps {
    data: TDataLegalReviewDetail;
    select_option_legal_review_submissions: SelectOption[];
}

const schema: yup.SchemaOf<TFormLegalReview> = yup.object().shape({
    legal_review_number: yup.string().required("Field nomor wajib diisi"),
    legal_review_submission_id: yup
        .number()
        .required("Field pengajuan legal review wajib diisi"),
    description: yup.string().required("Field description wajib diisi"),
    upload_file: yup.string().required("Field upload file wajib diisi"),
});

const yupSync = createYupSync(schema);

const Edit = (props: IEditLegalReviewProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.put(
            `${EndpointRoute.LegalReviewUpdate}/${props.data.id}`,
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
        Inertia.put(
            `${EndpointRoute.LegalReviewUpdate}/${props.data.id}`,
            { ...data, is_draft: true },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    return (
        <>
            <Main
                title="Edit Legal Review"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Legal Review", href: Route.LegalReview },
                    {
                        label: "Detail Review",
                        href: `${Route.LegalReview}/${props.data.id}`,
                    },
                    { label: "Edit Legal Review", href: null },
                ]}
            >
                <Container title="Edit Legal Review">
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        initialValues={{
                            legal_review_number: props.data.legal_review_number,
                            legal_review_submission_id:
                                props.data.legal_review_submission_id,
                            description: props.data.description,
                            upload_file: props.data.attachment_sheets[0].upload_file,
                        }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <Form.Item
                            name="legal_review_number"
                            label="Nomor"
                            rules={[yupSync]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="legal_review_submission_id"
                            label="No Memo DSP "
                            rules={[yupSync]}
                        >
                            <Select
                                options={
                                    props.select_option_legal_review_submissions
                                }
                            />
                        </Form.Item>
                        <Form.Item label="Nomor / Judul Proposal">
                            <Input
                                disabled
                                // TODO: replace proposal_label with actual proposal name
                                value="proposal_label"
                            />
                        </Form.Item>
                        <Form.Item
                            name="description"
                            label="Perihal"
                            rules={[yupSync]}
                        >
                            <Input.TextArea rows={4} />
                        </Form.Item>
                        <Form.Item label="Lampiran Draft PKS">
                            <Anchor>
                                <Anchor.Link
                                    // TODO: replace upload_file with actual upload file name
                                    title="upload_file"
                                    // TODO: replace upload_file_url with actual upload file url
                                    href="upload_file_url"
                                    target="blank"
                                />
                            </Anchor>
                        </Form.Item>
                        <Form.Item
                            name="upload_file"
                            label="Lampiran Legal Review"
                            rules={[yupSync]}
                        >
                            <UploadTemplateInput
                                accept={docFileType}
                                module="legal-review"
                                placeholder="Upload File"
                                defaultFileList={[
                                    {
                                        name: props.data.attachment_sheets[0]
                                            .upload_file,
                                        url: props.data.attachment_sheets[0]
                                            .upload_file_url,
                                        uid: props.data.attachment_sheets[0]
                                            .upload_file,
                                    },
                                ]}
                                // TODO: replace placeholder with actual template url
                                templateUrl="placeholder"
                            />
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

export default Edit;
