import React from "react";
import { Button, Row, Form, Space, Select, Input } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import { decisions, EDecision, TDataBAST } from "@/Modules/BAST";

type TPropsBASTDecision = {
    data: TDataBAST;
};

const Create = (props: TPropsBASTDecision) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const decision = Form.useWatch("decision", form);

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
                title="Keputusan Berita Acara Serah Terima"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: Route.BAST },
                    {
                        label: "Detail BAST",
                        href: `${Route.BAST}/${1}`, // TODO: need to adjust when data is ready
                    },
                    { label: "Keputusan", href: null },
                ]}
            >
                <Container title="Keputusan BAST">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                    >
                        <Form.Item label="Keputusan" name="decision">
                            <Select
                                placeholder="Pilih"
                                options={decisions.map((decision) => ({
                                    value: decision,
                                    label: decision,
                                }))}
                            />
                        </Form.Item>
                        {decision === EDecision.Feedback && (
                            <Form.Item label="Feedback" name="feedback">
                                <Input.TextArea />
                            </Form.Item>
                        )}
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

export default Create;
