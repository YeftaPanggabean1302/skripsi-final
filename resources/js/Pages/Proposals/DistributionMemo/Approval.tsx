import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";

import { Inertia } from "@inertiajs/inertia";

import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { TDataApprovalMemoForm } from "@/Modules/DistributionMemo";
import { TDataTemplateForm } from "@/Modules/TemplateForms";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import Container from "../../../Components/Container/Container";
import ControlledSelectInput from "../../../Components/Form/ControlledInputs/ControlledSelectInput";
import { useLoading } from "../../../Modules/Common";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";

const schema: yup.SchemaOf<TDataApprovalMemoForm> = yup.object().shape({
    is_approve: yup.boolean().required("Field Keputusan wajib diisi"),
    notes: yup.string().when("is_approve", {
        is: 0,
        then: yup.string().required("Field Feedback wajib diisi"),
    }),
});

type TDistributionMemoApprovalProps = {
    id: string;
    options: Array<string>;
};

const DistributionMemoApproval = (
    props: TDistributionMemoApprovalProps,
): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        watch,
    } = useForm<TDataApprovalMemoForm>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((distributionMemo) => {
        setIsLoading(true);

        return Inertia.post(
            `${Route.DistributionMemo}/${props?.id}/approval`,
            distributionMemo,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.get(`${Route.DistributionMemo}/${props?.id}`);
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
            title="Memo Penyaluran"
            breadcrumbs={[
                {
                    label: "Memo Penyaluran",
                    href: `${Route.DistributionMemo}`,
                },
                {
                    label: "Detail Memo Penyaluran",
                    href: `${Route.DistributionMemo}/${props?.id}`,
                },
                {
                    label: "Keputusan",
                    href: `${Route.DistributionMemo}/${props?.id}/approval`,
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
                            <Button
                                type="primary"
                                className="btn-danger"
                                onClick={cancelHandler}
                            >
                                Batal
                            </Button>

                            <Button
                                loading={isLoading}
                                disabled={!isValid}
                                type="primary"
                                className="btn-success"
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

export default DistributionMemoApproval;
