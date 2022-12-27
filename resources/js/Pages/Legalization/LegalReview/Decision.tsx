import React from "react";
import { Button, Row, Form, Space, Select, Input } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import {
    decisions,
    EDecision,
    TFormApprovalLegalReview,
} from "@/Modules/LegalReview";
import * as yup from "yup";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

type TPropsLegalReviewDecision = {
    id: number;
};

const schema: yup.SchemaOf<TFormApprovalLegalReview> = yup.object().shape({
    approve: yup.string().required("Field Persetujuan wajib diisi"),
    notes: yup.string().required("Field Masukan wajib diisi"),
});

const yupSync = createYupSync(schema);

const Decision = (props: TPropsLegalReviewDecision) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const decision = Form.useWatch("approve", form);

    const onSubmit = (payload) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.LegalReview}/${props.id}${EndpointRoute.LegalReviewApproval}`,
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
        Inertia.replace(`${Route.LegalReview}/${props.id}`);
    };

    return (
        <>
            <Main title="Legal Review">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Legal Review", href: Route.LegalReview },
                        {
                            label: "Detail Legal Review",
                            href: `${Route.LegalReview}/${props.id}`,
                        },
                        { label: "Decision", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        onFinish={onSubmit}
                        layout="vertical"
                        disabled={isLoading}
                    >
                        <ZenContainer title="Persetujuan Legal Review">
                            <Form.Item
                                label="Persetujuan"
                                name="approve"
                                rules={[yupSync("approve")]}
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
                                    label="Masukan"
                                    name="notes"
                                    rules={[yupSync("notes")]}
                                >
                                    <Input.TextArea />
                                </Form.Item>
                            )}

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

export default Decision;
