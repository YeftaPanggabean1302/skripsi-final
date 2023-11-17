import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Main } from "@/Layouts/Main";

import BoxContainer from "@/Components/Container/BoxContainer";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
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

const schema: yup.SchemaOf<TFormBeneficiaryDocument> = yup.object().shape({
    support_document: yup
        .string()
        .required("Field nama dokumen pendukung wajib diisi"),
    // module: yup.string().required("Field modul wajib diisi"),
    attachment: yup.mixed().required("Field lampiran wajib diisi"),
});

type TPropsBeneficiaryDocument = {
    beneficiaryId: number;
    supportDocument: TDataSupportDocument[];
};

const FormBeneficiary = (props: TPropsBeneficiaryDocument): JSX.Element => {
    const { supportDocument, beneficiaryId } = props;
    const params = new URLSearchParams(window.location.search);
    const { isLoading, setIsLoading } = useLoading();
    const [choosenDocument, setChoosenDocument] =
        React.useState<TDataSupportDocument | null>(null);

    const { handleSubmit, control, watch, setValue, setError } =
        useForm<TFormBeneficiaryDocument>({
            mode: "onChange",
            resolver: yupResolver(schema),
        });
    const [form] = Form.useForm();

    const [showUpload, setShowUpload] = useState(true);

    const onSubmit = handleSubmit((beneficieryDocument) => {
        setIsLoading(true);
        return Inertia.post(
            `${EndpointRoute.CreateBeneficiaryDocument}/${beneficiaryId}/add_document`,
            {
                ...beneficieryDocument,
                draft_pks_id: params.get("draft_pks_id"),
                pks_id: params.get("pks_id"),
                spm_id: params.get("spm_id"),
            },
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
        Inertia.get(`${Route.Beneficiary}/${beneficiaryId}`);
    };

    // const beneficieryDocumentsOption = React.useMemo<SelectOption[]>(() => {
    //     return (
    //         supportDocument?.map((beneficieryDocuments) => {
    //             return {
    //                 value: beneficieryDocuments.id,
    //                 label: beneficieryDocuments.name,
    //             };
    //         }) || []
    //     );
    // }, []);

    // const beneficiaryModuleOptions = React.useMemo<SelectOption[]>(() => {
    //     return (
    //         supportDocument?.map((beneficieryDocuments) => {
    //             return {
    //                 value: beneficieryDocuments.module,
    //                 label: beneficieryDocuments.module,
    //             };
    //         }) || []
    //     );
    // }, []);

    // React.useEffect(() => {
    //     if (watch("support_document_id")) {
    //         const choosenDocs = supportDocument.find(
    //             (supportDoc) => supportDoc.id === watch("support_document_id"),
    //         );

    //         setChoosenDocument(choosenDocs);
    //     }
    // }, [watch("support_document_id")]);

    // React.useEffect(() => {
    //     if (choosenDocument) {
    //         setValue("module", choosenDocument?.module);
    //     }
    // }, [choosenDocument]);

    React.useEffect(() => {
        // TODO set error
    }, [watch("attachment")]);

    const handlingBreadcrumb = () => {
        if (params.get("draft_pks_id") !== null) {
            return [
                { label: "PKS", href: Route.DraftPKS },
                {
                    label: "Daftar Draft Perjanjian Kerjasama (PKS)",
                    href: `${Route.DraftPKS}`,
                },
                {
                    label: "Tambah Draft PKS",
                    href: `${Route.DraftPKS}/${params.get("draft_pks_id")}`,
                },
                {
                    label: "Tambah Dokumen Pendukung",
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
                    label: "Tambah Dokumen Pendukung",
                    href: `${Route.PKS}/${params.get(
                        "pks_id",
                    )}/add_document?pks_id={${params.get("pks_id")}}`,
                },
            ];
        } else {
            return [
                { label: "SPM", href: Route.SPM },
                {
                    label: "Tambah SPM",
                    href: `${Route.CreateSPM}/${params.get("spm_id")}`,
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
        <Main title="Tambah Dokumen Pendukung">
            <MainContent breadcrumbs={handlingBreadcrumb()}>
                <BoxContainer
                    title={
                        <Typography.Title style={{ color: "white" }} level={5}>
                            Tambah Dokumen Pendukung
                        </Typography.Title>
                    }
                >
                    <Form
                        colon={false}
                        form={form}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                        onChange={(e: any) => {
                            if (e.target.id === "attachment") {
                                setShowUpload(true);
                            }
                        }}
                        disabled={isLoading}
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

                                    {/* <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledSelectInput
                                                showSearch
                                                name="module"
                                                label="Modul"
                                                disabled={true}
                                                placeholder="Pilih Modul"
                                                control={control}
                                                options={
                                                    beneficiaryModuleOptions
                                                }
                                                required
                                            />
                                        </Col>
                                    </Row> */}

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
                                                        showUploadList={
                                                            showUpload
                                                        }
                                                        accept={
                                                            choosenDocument?.document_types ||
                                                            "PDF, Word, Excel, PNG, JPG, ZIP"
                                                        }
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

export default FormBeneficiary;
