import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import { useForm } from "react-hook-form";

import ContainerForm from "@/Components/Form/Components/Container";
import { Inertia } from "@inertiajs/inertia";

import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { Route } from "@/Enums/Route";
import { pdfFileType, useLoading } from "@/Modules/Common";
import { TDataUploadFinal } from "@/Modules/DistributionMemo";
import { setServerError, useServerError } from "@/Utils/error";
import { Typography } from "antd";
import React from "react";
import * as yup from "yup";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

const schema: yup.SchemaOf<TDataUploadFinal> = yup.object().shape({
    upload_file: yup.string().required("File Wajib Diisi"),
});

type TDistributionMemoFinalUploadProps = {
    id: string;
};

const DistributionMemoFinalUpload = (
    props: TDistributionMemoFinalUploadProps,
): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const { id } = props;

    const { handleSubmit, control, setError } = useForm<TDataUploadFinal>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const handleUploadFinal = handleSubmit((distributionMemo) => {
        setIsLoading(true);

        return Inertia.post(
            `${Route.DistributionMemo}/${id}/final-upload`,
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

    const handleCancel = () => {
        Inertia.get(`${Route.DistributionMemo}/${id}`);
    };

    return (
        <Main title="Upload Memo Penyaluran Final">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Daftar Memo penyaluran",
                        href: Route.DistributionMemo,
                    },
                    {
                        label: "Detail Memo Penyaluran",
                        href: `${Route.DistributionMemo}/${id}`,
                    },
                    {
                        label: "Upload Memo Penyaluran Final",
                        href: `${Route.DistributionMemo}/${id}/final-upload`,
                    },
                ]}
            >
                {" "}
                <Form
                    labelCol={{ span: 24 }}
                    labelAlign="left"
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={handleUploadFinal}
                    layout="vertical"
                    disabled={isLoading}
                >
                    <ZenContainer title="Upload Memo Penyaluran Final">
                        <Row gutter={20}>
                            <Col>
                                <div>
                                    <Typography.Text>
                                        Upload Memo Penyaluran Final{" "}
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
                                    module="distribution-memos"
                                    prefix="distributionMemo"
                                    fileVersion={1}
                                    accept={pdfFileType}
                                />
                            </Col>
                        </Row>

                        <Row justify="start">
                            <Space>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={isLoading}
                                >
                                    Simpan
                                </Button>
                                <Button type="ghost" onClick={handleCancel}>
                                    Batalkan
                                </Button>
                            </Space>
                        </Row>
                    </ZenContainer>
                </Form>
            </MainContent>
        </Main>
    );
};

export default DistributionMemoFinalUpload;
