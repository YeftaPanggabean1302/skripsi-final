import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";

import * as yup from "yup";

import ContainerForm from "@/Components/Form/Components/Container";

import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import { createYupSync } from "@/Utils/utils";
import { TDataUser } from "@/Modules/User";
import MainContent from "@/Components/Container/MainContent";

// TODO change data
const schema: yup.SchemaOf<any> = yup.object().shape({
    attachment: yup.string().required("Field Upload FPKK Final wajib diisi"),
});

const yupSync = createYupSync(schema);

type FPKKUploadFinalProps = {
    id: string;
    latestAttachmentPath: string;
    user: {
        info: TDataUser;
    };
};
const UploadFinalPage = (props: FPKKUploadFinalProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const handleSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.FPKK}/${props.id}${EndpointRoute.FinalUploadFPKK}`,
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

    const handleCancel = () => {
        Inertia.replace(`${Route.FPKK}/${props.id}`);
    };

    return (
        <>
            <Main title="Formulir Persetujuan Kegiatan Kesekretariatan">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar FPKK", href: Route.FPKK },
                        {
                            label: "Detail FPKK",
                            href: `${Route.FPKK}/${props?.id}`,
                        },
                        { label: "Upload Final", href: null },
                    ]}
                >
                    <ContainerForm title="Upload FPKK Final">
                        <Form
                            labelCol={{ span: 24 }}
                            labelAlign="left"
                            colon={false}
                            style={{ width: "100%" }}
                            onFinish={handleSubmit}
                            form={form}
                            layout="vertical"
                            disabled={isLoading}
                        >
                            <Row gutter={20}>
                                <Col>
                                    <div>
                                        <Typography.Text>
                                            Upload FPKK Final{" "}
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
                                        name="attachment"
                                        rules={[yupSync("attachment")]}
                                    >
                                        <UploadFileInput
                                            placeholder="Tambah File"
                                            label=""
                                            module="fpkk"
                                            prefix="fpkk"
                                            error=""
                                            accept=".pdf"
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row justify="start">
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Kembali
                                    </Button>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        disabled={isLoading}
                                    >
                                        Kirim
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

export default UploadFinalPage;
