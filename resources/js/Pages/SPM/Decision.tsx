import React from "react";
import { Button, Row, Form, Space, Select, Input } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import { EDecision } from "@/Modules/SPM";

const decisionOption = [EDecision.Diterima, EDecision.Feedback];

const Decision = (props) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const decision = Form.useWatch("decision", form);

    const onSubmit = (data) => {
        setIsLoading(true);
        // TODO adjust endpoint
        Inertia.post(EndpointRoute.CreateProposal, data, {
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
                        href: `${Route.SPM}/${1}`, // TODO: need to adjust when data is ready
                    },
                    { label: "Keputusan", href: null },
                ]}
            >
                <Container title="Keputusan SPM">
                    <Form
                        form={form}
                        labelCol={{ span: 24 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                    >
                        <Form.Item label="Keputusan" name="decision">
                            <Select
                                placeholder="Pilih"
                                options={decisionOption.map((decision) => ({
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

export default Decision;
