import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import { useForm } from "react-hook-form";

import { Inertia } from "@inertiajs/inertia";
import ContainerForm from "@/Components/Form/Components/Container";

import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { TDataApprovalPKSForm } from "@/Modules/PKS";
import { setServerError, useServerError } from "@/Utils/error";
import { Typography } from "antd";
import React from "react";
import * as yup from "yup";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";

const schema: yup.SchemaOf<TDataApprovalPKSForm> = yup.object().shape({
    is_approve: yup.boolean().required("Field Keputusan wajib diisi"),
    notes: yup.string().when("is_approve", {
        is: 0,
        then: yup.string().required("Field Feedback wajib diisi"),
    }),
});

type PKSFinalUploadProps = {
    id: string;
    options: Array<string>;
};

const PKSFinalUpload = (props: PKSFinalUploadProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        watch,
    } = useForm<TDataApprovalPKSForm>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const handleUploadFormPKSFinal = handleSubmit((pks) => {
        setIsLoading(true);

        return Inertia.post(`${Route.PKS}/${props?.id}/final-upload`, pks, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.get(`${Route.PKS}/${props?.id}`);
    };

    return (
        <Main
            title="Daftar Perjanjian Kerjasama (PKS)"
            breadcrumbs={[
                {
                    label: "Dashboard",
                    href: Route.Dashboard,
                },
                {
                    label: "Daftar PKS",
                    href: Route.PKS,
                },
                {
                    label: "Detail PKS",
                    href: `${Route.PKS}/${props?.id}`,
                },
                {
                    label: "Upload PKS Final",
                    href: `${Route.PKS}/${props?.id}/upload-final`,
                },
            ]}
        >
            <ContainerForm title="Upload PKS Final">
                <Form
                    labelCol={{ span: 24 }}
                    labelAlign="left"
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={handleUploadFormPKSFinal}
                    layout="vertical"
                >
                    <Row gutter={20}>
                        <Col>
                            <Form.Item label="Upload PKS Final" required>
                                <Typography.Text
                                    type="secondary"
                                    style={{
                                        marginBottom: "10px",
                                        marginTop: "-3px",
                                        display: "block",
                                    }}
                                >
                                    (Sudah Ditandatangani)
                                </Typography.Text>
                            </Form.Item>
                        </Col>

                        <Col>
                            <ControlledFileInput
                                placeholder="Tambah File"
                                label=""
                                control={control}
                                name="upload_file"
                                labelCol={{ xs: 24 }}
                                module="upload_file"
                                prefix="memo"
                                fileVersion={1}
                            />
                        </Col>
                    </Row>

                    <Row justify="start">
                        <Space>
                            <Button
                                type="primary"
                                htmlType="submit"
                                disabled={!isValid || isLoading}
                            >
                                Simpan
                            </Button>
                            <Button type="ghost" onClick={handleCancel}>
                                Batalkan
                            </Button>
                        </Space>
                    </Row>
                </Form>
            </ContainerForm>
        </Main>
    );
};

export default PKSFinalUpload;
