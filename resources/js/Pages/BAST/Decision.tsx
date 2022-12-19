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
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import { TDataDecisionBastForm } from "@/Modules/BAST";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TDataDecisionBastForm> = yup.object().shape({
    is_approve: yup.boolean().required("Field Keputusan wajib diisi"),
    notes: yup.string().when("is_approve", {
        is: 0,
        then: yup.string().required("Field Masukan wajib diisi"),
    }),
    upload_file: yup.string().when("is_approve", {
        is: 1,
        then: yup.string().required("Field Attachment wajib diisi"),
    }),
});

type TDecisionProps = {
    id: string;
    options: Array<string>;
};

const Decision = (props: TDecisionProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const { handleSubmit, control, setError, watch } =
        useForm<TDataDecisionBastForm>({
            mode: "onChange",
            resolver: yupResolver(schema),
        });

    const onSubmit = handleSubmit((bast) => {
        setIsLoading(true);

        return Inertia.post(`${Route.BAST}/decision/${props?.id}`, bast, {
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
        Inertia.get(`${Route.BAST}/${props?.id}`);
    };

    const isApproveOption = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Disetujui",
                value: 1,
            },
            {
                label: "Masukan",
                value: 0,
            },
        ];
    }, []);

    return (
        <Main title="Keputusan Berita Acara Serah Terima">
            <MainContent
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: Route.BAST },
                    {
                        label: "Detail BAST",
                        href: `${Route.BAST}/${props.id}`,
                    },
                    { label: "Keputusan", href: null },
                ]}
            >
                <Form
                    form={form}
                    labelCol={{ span: 6 }}
                    labelAlign="right"
                    colon={false}
                    style={{ width: "100%" }}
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
                                        label="Masukan"
                                        labelCol={{ xs: 24 }}
                                        placeholder="Masukan"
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
                                <Button type="ghost" onClick={cancelHandler}>
                                    Batal
                                </Button>

                                <Button
                                    loading={isLoading}
                                    type="primary"
                                    htmlType="submit"
                                >
                                    Simpan
                                </Button>
                            </Space>
                        </Col>
                    </Row>
                </Form>
            </MainContent>
        </Main>
    );
};

export default Decision;
