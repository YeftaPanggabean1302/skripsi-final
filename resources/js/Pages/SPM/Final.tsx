import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import { useForm } from "react-hook-form";

import ContainerForm from "@/Components/Form/Components/Container";
import { Inertia } from "@inertiajs/inertia";

import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { Route } from "@/Enums/Route";
import { pdfFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { Typography } from "antd";
import React from "react";
import * as yup from "yup";
import { TDataFinalUploadSPMForm } from "@/Modules/SPM";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

const schema: yup.SchemaOf<TDataFinalUploadSPMForm> = yup.object().shape({
    upload_file: yup.string().required("File Wajib Diisi"),
    attachment: yup.string(),
});

type SPMFinalUploadProps = {
    id: string;
};

const BastFinalUpload = (props: SPMFinalUploadProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const { id } = props;

    const { handleSubmit, control, setError } =
        useForm<TDataFinalUploadSPMForm>({
            mode: "onChange",
            resolver: yupResolver(schema),
        });

    const handleUploadFormBastFinal = handleSubmit((spm) => {
        setIsLoading(true);
        spm.attachment = spm.upload_file;

        return Inertia.post(`${Route.SPM}/${id}/upload-final`, spm, {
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
        Inertia.get(`${Route.SPM}/${id}`);
    };

    return (
        <Main title="Surat Perintah Membayar">
            <MainContent
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar SPM", href: Route.SPM },
                    {
                        label: "Detail SPM",
                        href: `${Route.SPM}/${id}`,
                    },
                    { label: "Upload SPM Final", href: null },
                ]}
            >
                <Form
                    colon={false}
                    onFinish={handleUploadFormBastFinal}
                    layout="vertical"
                    disabled={isLoading}
                >
                    <ZenContainer title="Upload SPM Final">
                        <Row gutter={20}>
                            <Col>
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
                            </Col>

                            <Col>
                                <ControlledFileInput
                                    placeholder="Tambah File"
                                    label=""
                                    control={control}
                                    name="upload_file"
                                    labelCol={{ xs: 24 }}
                                    module="spm"
                                    prefix="final"
                                    fileVersion={1}
                                    accept={pdfFileType}
                                />
                            </Col>
                        </Row>

                        <Space>
                            <Button type="ghost" onClick={handleCancel}>
                                Batal
                            </Button>
                            <Button
                                type="primary"
                                htmlType="submit"
                                disabled={isLoading}
                            >
                                Kirim
                            </Button>
                        </Space>
                    </ZenContainer>
                </Form>
            </MainContent>
        </Main>
    );
};

export default BastFinalUpload;
