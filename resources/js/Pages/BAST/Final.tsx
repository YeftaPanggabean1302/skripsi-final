import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import { useForm } from "react-hook-form";

import ContainerForm from "@/Components/Form/Components/Container";
import { Inertia } from "@inertiajs/inertia";

import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { Route } from "@/Enums/Route";
import { finalUploadFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { Typography } from "antd";
import React from "react";
import * as yup from "yup";
import { TDataFinalUploadBastForm } from "@/Modules/BAST";

const schema: yup.SchemaOf<TDataFinalUploadBastForm> = yup.object().shape({
    upload_file: yup.string().required("File Wajib Diisi"),
    attachment: yup.string(),
});

type BastFinalUploadProps = {
    id: string;
};

const BastFinalUpload = (props: BastFinalUploadProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        watch,
    } = useForm<TDataFinalUploadBastForm>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const handleUploadFormBastFinal = handleSubmit((bast) => {
        setIsLoading(true);
        bast.attachment = bast.upload_file;

        return Inertia.post(`${Route.BAST}/final/${props?.id}`, bast, {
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
        Inertia.get(`${Route.BAST}/${props?.id}`);
    };

    return (
        <Main
            title="Berita Acara Serah Terima"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                { label: "Daftar BAST", href: Route.BAST },
                {
                    label: "Detail BAST",
                    href: `${Route.BAST}/${props.id}`,
                },
                { label: "Upload BAST Final", href: null },
            ]}
        >
            <ContainerForm title="Upload BAST Final">
                <Form
                    labelCol={{ span: 24 }}
                    labelAlign="left"
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={handleUploadFormBastFinal}
                    layout="vertical"
                >
                    <Row gutter={20}>
                        <Col>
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
                        </Col>

                        <Col>
                            <ControlledFileInput
                                placeholder="Tambah File"
                                label=""
                                control={control}
                                name="upload_file"
                                labelCol={{ xs: 24 }}
                                module="upload_file"
                                prefix="bast"
                                fileVersion={1}
                                accept={finalUploadFileType}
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

export default BastFinalUpload;
