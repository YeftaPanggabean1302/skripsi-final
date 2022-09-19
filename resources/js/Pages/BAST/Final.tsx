import React from "react";
import {
    Button,
    Row,
    Form,
    Space,
    Select,
    Input,
    Typography,
    Anchor,
} from "antd";
import { Inertia } from "@inertiajs/inertia";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import { decisions, EDecision, TDataBAST } from "@/Modules/BAST";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";

type TPropsBASTDecision = {
    data: TDataBAST;
};

const Create = (props: TPropsBASTDecision) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (payload) => {
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateProposal, payload, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleCancel = () => {
        // TODO: need to adjust when data is ready
        Inertia.visit(`${Route.BAST}/${1}`);
    };

    return (
        <>
            <Main
                title="Berita Acara Serah Terima"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: Route.BAST },
                    {
                        label: "Detail BAST",
                        href: `${Route.BAST}/${1}`, // TODO: need to adjust when data is ready
                    },
                    { label: "Upload BAST Final", href: null },
                ]}
            >
                <Container title="Upload BAST Final">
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
                                        Upload BAST Final{" "}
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
                                    module="bast"
                                    label=""
                                    error=""
                                    placeholder="Tambah File"
                                    help={undefined}
                                    style={{ margin: 0 }}
                                />
                                {/* TODO: handle permission */}
                                {true && (
                                    <Anchor>
                                        <Anchor.Link
                                            href=""
                                            title="fpkk_mesuji_rev_3_2022.pdf"
                                            target="_blank"
                                        />
                                    </Anchor>
                                )}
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

export default Create;
