import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Input, Row, Select, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";

import { Inertia } from "@inertiajs/inertia";

import Container from "@/Components/Container/Container";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { TDataApprovalFPKKForm } from "@/Modules/FPKK";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";

const schema: yup.SchemaOf<TDataApprovalFPKKForm> = yup.object().shape({
    is_approve: yup.boolean().required("Field Keputusan wajib diisi"),
    notes: yup.string().when("is_approve", {
        is: 0,
        then: yup.string().required("Field Feedback wajib diisi"),
    }),
});

type FPKKApprovalProps = {
    id: string;
    options: Array<string>;
};

const FPKKApproval = (props: FPKKApprovalProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchIsApprove = Form.useWatch("is_approve", form);

    const onSubmit = (fpkkData) => {
        setIsLoading(true);

        return Inertia.post(`${Route.FPKK}/${props?.id}/approval`, fpkkData, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const cancelHandler = () => {
        Inertia.get(`${Route.FPKK}/${props?.id}`);
    };

    const isApproveOption = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Diterima",
                value: 1,
            },
            {
                label: "Feedback",
                value: 0,
            },
        ];
    }, []);

    return (
        <Main
            title="Formulir Persetujan Kegiatan Kesekretariatan"
            breadcrumbs={[
                {
                    label: "Dashboard",
                    href: `${Route.Dashboard}`,
                },
                { label: "Daftar FPKK", href: Route.FPKK },
                { label: "Detail FPKK", href: `${Route.FPKK}/${props?.id}` },
                // TODO cahnge route
                {
                    label: "Keputusan FPKK",
                    href: `${Route.FPKK}/${props?.id}/approval`,
                },
            ]}
        >
            <Form
                form={form}
                labelCol={{ span: 6 }}
                labelAlign="right"
                colon={false}
                style={{ width: "100%", marginTop: "2rem" }}
                onFinish={onSubmit}
                disabled={isLoading}
                layout="vertical"
            >
                <Container>
                    <Row justify="center">
                        <Col xl={12}>
                            <Form.Item name="is_approve" label="Keputusan">
                                <Select
                                    placeholder="Pilih Keputusan"
                                    options={isApproveOption}
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                    {watchIsApprove === 0 && (
                        <Row justify="center">
                            <Col xl={12}>
                                <Form.Item name="notes" label="Feedback">
                                    <Input.TextArea placeholder="Feedback" />
                                </Form.Item>
                            </Col>
                        </Row>
                    )}
                </Container>

                <Row
                    align="middle"
                    justify="center"
                    style={{ marginTop: "2rem" }}
                >
                    <Col xl={12}>
                        <Space direction="horizontal">
                            <Button onClick={cancelHandler}>Batal</Button>

                            <Button type="primary" htmlType="submit">
                                Simpan
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </Form>
        </Main>
    );
};

export default FPKKApproval;
