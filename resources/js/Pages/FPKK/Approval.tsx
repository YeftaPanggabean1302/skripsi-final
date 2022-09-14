import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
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

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        watch,
    } = useForm<TDataApprovalFPKKForm>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((fpkkData) => {
        setIsLoading(true);

        return Inertia.post(`${Route.FPKK}/${props?.id}/approval`, fpkkData, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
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
                layout="vertical"
            >
                <Container>
                    <Row justify="center">
                        <Col xl={12}>
                            <ControlledSelectInput
                                name="is_approve"
                                label="Keputusan"
                                placeholder="Pilih Keputusan"
                                control={control}
                                options={isApproveOption}
                                labelCol={{ xs: 24 }}
                                disabled={isLoading}
                            />
                        </Col>
                    </Row>

                    {watch("is_approve") === 0 && (
                        <Row justify="center">
                            <Col xl={12}>
                                <ControlledTextAreaInput
                                    control={control}
                                    name="notes"
                                    label="Feedback"
                                    labelCol={{ xs: 24 }}
                                    placeholder="Feedback"
                                    disabled={isLoading}
                                />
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

                            <Button
                                loading={isLoading}
                                disabled={!isValid}
                                type="primary"
                                htmlType="submit"
                            >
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
