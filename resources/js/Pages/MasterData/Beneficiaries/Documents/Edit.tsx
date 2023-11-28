import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import { Main } from "@/Layouts/Main";

import BoxContainer from "@/Components/Container/BoxContainer";
import { TFormBeneficiaryDocument } from "@/Modules/Beneficiary";
import { Inertia } from "@inertiajs/inertia";
import * as yup from "yup";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataSupportDocument } from "@/Modules/SupportDocument";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import MainContent from "@/Components/Container/MainContent";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { TTemplateFormAttachment } from "@/Modules/Attachments";

const schema: yup.SchemaOf<TFormBeneficiaryDocument> = yup.object().shape({
    support_document: yup
        .string()
        .required("Field nama dokumen pendukung wajib diisi"),
    attachment: yup.string(),
});

type TPropsBeneficiaryDocument = {
    beneficiaryId: number;
    supportDocument: {
        id: number;
        name: string;
        attachment: TTemplateFormAttachment;
    };
};

const Edit = (props: TPropsBeneficiaryDocument): JSX.Element => {
    const { supportDocument, beneficiaryId } = props;
    const params = new URLSearchParams(window.location.search);
    const { isLoading, setIsLoading } = useLoading();
    const [choosenDocument] = React.useState<TDataSupportDocument | null>(null);

    const { handleSubmit, control, setError } =
        useForm<TFormBeneficiaryDocument>({
            mode: "onChange",
            resolver: yupResolver(schema),
            defaultValues: {
                support_document: supportDocument.name,
            },
        });
    const [form] = Form.useForm();

    const onSubmit = handleSubmit((beneficieryDocument) => {
        return Inertia.put(
            `${EndpointRoute.CreateBeneficiaryDocument}/${beneficiaryId}/edit_document/${supportDocument.id}`,
            {
                ...beneficieryDocument,
                draft_pks_id: params.get("draft_pks_id"),
                pks_id: params.get("pks_id"),
                spm_id: params.get("spm_id"),
                beneficiary_document_id: params.get("beneficiary_document_id"),
            },
            {
                onStart: () => {
                    setIsLoading(true);
                },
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
        if (params.get("draft_pks_id") !== null) {
            Inertia.get(`${Route.DraftPKS}/${params.get("draft_pks_id")}`);
        } else if (params.get("pks_id") !== null) {
            Inertia.get(`${Route.PKS}/${params.get("pks_id")}`);
        } else {
            Inertia.get(`${Route.SPM}/${params.get("spm_id")}`);
        }
    };

    const handlingBreadcrumb = () => {
        if (params.get("draft_pks_id") !== null) {
            return [
                { label: "PKS", href: Route.DraftPKS },
                {
                    label: "Daftar Draft Perjanjian Kerjasama (PKS)",
                    href: `${Route.DraftPKS}`,
                },
                {
                    label: "Detail Draft PKS",
                    href: `${Route.DraftPKS}/${params.get("draft_pks_id")}`,
                },
                {
                    label: "Edit Dokumen Pendukung",
                    href: `${Route.DraftPKS}/${params.get(
                        "draft_pks_id",
                    )}/add_document?draftPks=${params.get("draft_pks_id")}}`,
                },
            ];
        } else if (params.get("pks_id") !== null) {
            return [
                { label: "PKS", href: Route.PKS },
                {
                    label: "Daftar PKS",
                    href: `${Route.PKS}`,
                },
                {
                    label: "Detail PKS",
                    href: `${Route.PKS}/${params.get("pks_id")}`,
                },
                {
                    label: "Edit Dokumen Pendukung",
                    href: `${Route.PKS}/${params.get(
                        "pks_id",
                    )}/add_document?pks_id={${params.get("pks_id")}}`,
                },
            ];
        } else {
            return [
                { label: "SPM", href: Route.SPM },
                {
                    label: "Detail SPM",
                    href: `${Route.SPM}/${params.get("spm_id")}`,
                },
                {
                    label: "Tambah Dokumen Pendukung",
                    href: `${Route.CreateSPM}/${params.get(
                        "spm_id",
                    )}/add_document?spm_id=${params.get("spm_id")}`,
                },
            ];
        }
    };
    return (
        <Main title="Edit Dokumen Pendukung">
            <MainContent breadcrumbs={handlingBreadcrumb()}>
                <BoxContainer
                    title={
                        <Typography.Title style={{ color: "white" }} level={5}>
                            Edit Dokumen Pendukung
                        </Typography.Title>
                    }
                >
                    <Form
                        colon={false}
                        form={form}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                        disabled={isLoading}
                        initialValues={{
                            support_document: supportDocument?.name,
                        }}
                    >
                        <Container>
                            <Row gutter={30} justify="center">
                                <Col md={{ span: 12 }}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                name="support_document"
                                                label="Nama Dokumen Pendukung"
                                                placeholder="Pilih Dokumen Pendukung"
                                                control={control}
                                                required
                                            />
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginBottom: "20px" }}
                                    >
                                        <Col md={{ span: 24 }}>
                                            <Row align="middle">
                                                <Col md={{ span: 10 }}>
                                                    <Space direction="vertical">
                                                        <label
                                                            htmlFor="attachment"
                                                            style={{
                                                                color: "#8777D9",
                                                            }}
                                                        >
                                                            Lampiran
                                                        </label>

                                                        <Typography.Text type="secondary">
                                                            Pastikan tipe
                                                            dokumen sesuai ini (
                                                            {choosenDocument?.document_types ||
                                                                "PDF, Word, Excel, PNG, JPG, ZIP"}
                                                            )
                                                        </Typography.Text>
                                                    </Space>
                                                </Col>
                                                <Col md={{ span: 14 }}>
                                                    <ControlledFileInput
                                                        placeholder="Tambah File"
                                                        label=""
                                                        control={control}
                                                        name="attachment"
                                                        labelCol={{ xs: 24 }}
                                                        module="beneficiary"
                                                        prefix="attachment"
                                                        accept={
                                                            choosenDocument?.document_types ||
                                                            ".pdf,.png,.docx,.jpg,.csv,.xlsx,.xls,.zip"
                                                        }
                                                        {...(supportDocument.attachment
                                                            ? {
                                                                  defaultFileList:
                                                                      [
                                                                          {
                                                                              uid: supportDocument.id.toFixed(),
                                                                              name: supportDocument
                                                                                  .attachment
                                                                                  .upload_file,
                                                                              preview:
                                                                                  supportDocument
                                                                                      .attachment
                                                                                      .upload_file_url,
                                                                              url: supportDocument
                                                                                  .attachment
                                                                                  .upload_file_url,
                                                                          },
                                                                      ],
                                                              }
                                                            : {})}
                                                    />
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>

                                    <Space direction="horizontal">
                                        <Button
                                            type="default"
                                            onClick={cancelHandler}
                                        >
                                            Kembali
                                        </Button>
                                        <Button
                                            loading={isLoading}
                                            type="primary"
                                            htmlType="submit"
                                        >
                                            Kirim
                                        </Button>
                                    </Space>
                                </Col>
                            </Row>
                        </Container>
                    </Form>
                </BoxContainer>
            </MainContent>
        </Main>
    );
};

export default Edit;
