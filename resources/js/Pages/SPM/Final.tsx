import Container from "@/Components/Form/Components/Container";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TDataBAST } from "@/Modules/BAST";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { Inertia } from "@inertiajs/inertia";
import { Anchor, Button, Form, Row, Space, Typography } from "antd";
import React from "react";

const Final = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (data) => {
        setIsLoading(true);
        // adjust endpoint
        Inertia.post(EndpointRoute.FinalSPM, data, {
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
        // TODO: need to adjust when data is ready
        Inertia.visit(`${Route.SPM}/${1}`);
    };

    return (
        <>
            <Main
                title="Surat Perintah Membayar"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar SPM", href: Route.SPM },
                    {
                        label: "Detail SPM",
                        href: `${Route.BAST}/${1}`, // TODO: need to adjust when data is ready
                    },
                    { label: "Upload SPM Final", href: null },
                ]}
            >
                <Container title="Upload SPM Final">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                    >
                        <Form.Item name="final_upload">
                            <Space size="large">
                                <div>
                                    <Typography.Text>
                                        Upload SPM Final{" "}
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
                                <UploadFileInput
                                    module="spm"
                                    label=""
                                    error=""
                                    placeholder="Tambah File"
                                    help={undefined}
                                    style={{ margin: 0 }}
                                />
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
