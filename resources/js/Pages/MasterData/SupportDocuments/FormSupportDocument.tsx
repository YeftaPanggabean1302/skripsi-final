import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import { Main } from "@/Layouts/Main";

import { Inertia } from "@inertiajs/inertia";
import * as yup from "yup";
import Container from "@/Components/Container/Container";
import ControlledMultipleCheckbox from "@/Components/Form/ControlledInputs/ControlledMultipleCheckbox";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledSwitchInput from "@/Components/Form/ControlledInputs/ControlledSwitchInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import {
    TDataSupportDocument,
    TFormSupportDocument,
} from "@/Modules/SupportDocument";
import { setServerError, useServerError } from "@/Utils/error";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TFormSupportDocument> = yup.object().shape({
    name: yup.string().required("Field name wajib diisi"),
    module: yup.string().required("Field module wajib diisi"),
    is_active: yup.boolean().required("Field status wajib diisi"),
    document_types: yup
        .array()
        .min(1, "Document Type field setidaknya harus memiliki satu item")
        .required("Document Type field wajib diisi"),
});

type TPropsSupportDocument = {
    data: TDataSupportDocument;
    isUpdate: boolean;
    moduleOptions: string[];
};

const FormSupportDocument = (props: TPropsSupportDocument): JSX.Element => {
    const { data, isUpdate = false, moduleOptions: modules } = props;
    const { isLoading, setIsLoading } = useLoading();

    const { handleSubmit, control, setError, getValues, watch } =
        useForm<TFormSupportDocument>({
            mode: "onChange",
            resolver: yupResolver(schema),
            defaultValues: isUpdate
                ? {
                      document_types: data.document_types.split(","),
                      is_active: data.is_active,
                      module: data.module,
                      name: data.name,
                  }
                : {
                      is_active: false,
                  },
        });

    watch();

    const onSubmit = handleSubmit((supportDocument) => {
        setIsLoading(true);
        const supportDocumentRequest = {
            ...supportDocument,
            document_types: supportDocument?.document_types
                .filter((value, index, self) => {
                    return self.indexOf(value) === index;
                })
                .join(","),
        };
        if (isUpdate) {
            return Inertia.put(
                `${EndpointRoute.UpdateSupportDocument}/${data.id}`,
                supportDocumentRequest,
            );
        }

        return Inertia.post(
            EndpointRoute.CreateSupportDocument,
            supportDocumentRequest,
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
        const redirectLink = !isUpdate
            ? Route.SupportDocument
            : `${Route.SupportDocument}/${data?.id}`;
        Inertia.get(redirectLink);
    };

    const moduleOptions = React.useMemo<SelectOption[]>(() => {
        return modules?.map((module) => {
            return {
                value: module,
                label: module,
            };
        });
    }, []);

    return (
        <Main
            title={`${
                isUpdate ? "Edit Dokumen Pendukung" : "Tambah Dokumen Pendukung"
            }`}
        >
            <MainContent
                breadcrumbs={[
                    {
                        label: "Master Data",
                        href: null,
                    },
                    {
                        label: "Daftar Dokumen Pendukung",
                        href: Route.SupportDocument,
                    },
                    {
                        label: isUpdate
                            ? "Edit Dokumen Pendukung"
                            : "Tambah Dokumen Pendukung",
                        href: isUpdate
                            ? `${Route.UpdateSupportDocument}/${data.id}`
                            : `${Route.CreateSupportDocument}`,
                    },
                ]}
            >
                <Form
                    labelCol={{ span: 6 }}
                    labelAlign="right"
                    colon={false}
                    style={{ width: "100%", marginTop: "2rem" }}
                    onFinish={onSubmit}
                    disabled={isLoading}
                >
                    <Container>
                        <Row justify="start">
                            <Col xl={12}>
                                <ControlledTextInput
                                    control={control}
                                    name="name"
                                    label="Nama Dokumen"
                                    placeholder="Nama Dokumen"
                                />
                            </Col>
                        </Row>
                        <Row justify="start">
                            <Col xl={12}>
                                <ControlledSelectInput
                                    name="module"
                                    label="Module"
                                    placeholder="Pilih Module"
                                    control={control}
                                    options={moduleOptions}
                                    labelCol={{ xs: 6 }}
                                />
                            </Col>
                        </Row>
                        <Row justify="start">
                            <Col xl={12}>
                                <ControlledSwitchInput
                                    control={control}
                                    name="is_active"
                                    label="Status"
                                />
                            </Col>
                        </Row>

                        <Row justify="start" align="top">
                            <Col xl={3}>
                                <p className="label">Tipe Dokumen</p>
                            </Col>

                            <Col xl={3}>
                                <ControlledMultipleCheckbox
                                    currentValue={getValues("document_types")}
                                    control={control}
                                    name="document_types"
                                    value="PDF"
                                    title="PDF"
                                    label="Tipe Dokumen"
                                    showLabel={false}
                                />
                            </Col>

                            <Col xl={3}>
                                <ControlledMultipleCheckbox
                                    currentValue={getValues("document_types")}
                                    control={control}
                                    name="document_types"
                                    value="XLS"
                                    title="XLS"
                                    label="Tipe Dokumen"
                                    showLabel={false}
                                />
                            </Col>

                            <Col xl={3}>
                                <ControlledMultipleCheckbox
                                    currentValue={getValues("document_types")}
                                    control={control}
                                    name="document_types"
                                    value="JPG/JPEG"
                                    title="JPG/JPEG"
                                    label="Tipe Dokumen"
                                    showLabel={false}
                                />
                            </Col>
                        </Row>

                        <Row justify="start" align="top">
                            <Col xl={3}></Col>

                            <Col xl={3}>
                                <ControlledMultipleCheckbox
                                    currentValue={getValues("document_types")}
                                    control={control}
                                    name="document_types"
                                    value="DOCX"
                                    title="DOCX"
                                    label="Tipe Dokumen"
                                    showLabel={false}
                                />
                            </Col>

                            <Col xl={3}>
                                <ControlledMultipleCheckbox
                                    currentValue={getValues("document_types")}
                                    control={control}
                                    name="document_types"
                                    value="XLSX"
                                    title="XLSX"
                                    label="Tipe Dokumen"
                                    showLabel={false}
                                />
                            </Col>
                        </Row>

                        <Row justify="start" align="top">
                            <Col xl={3}></Col>

                            <Col xl={3}>
                                <ControlledMultipleCheckbox
                                    currentValue={getValues("document_types")}
                                    control={control}
                                    name="document_types"
                                    value="DOC"
                                    title="DOC"
                                    label="Tipe Dokumen"
                                    showLabel={false}
                                />
                            </Col>

                            <Col xl={3}>
                                <ControlledMultipleCheckbox
                                    currentValue={getValues("document_types")}
                                    control={control}
                                    name="document_types"
                                    value="PNG"
                                    title="PNG"
                                    label="Tipe Dokumen"
                                    showLabel={false}
                                />
                            </Col>
                        </Row>
                    </Container>

                    <Row
                        align="middle"
                        justify="end"
                        style={{ marginTop: "2rem" }}
                    >
                        <Space direction="horizontal">
                            <Button
                                loading={isLoading}
                                type="primary"
                                className="btn-success"
                                htmlType="submit"
                            >
                                Kirim
                            </Button>
                            <Button
                                type="primary"
                                className="btn-danger"
                                onClick={cancelHandler}
                            >
                                Kembali
                            </Button>
                        </Space>
                    </Row>
                </Form>
            </MainContent>
        </Main>
    );
};

export default FormSupportDocument;
