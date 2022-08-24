import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import { Main } from "../../../../Layouts/Main";

import BoxContainer from "@/Components/Container/BoxContainer";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import {
    TDataBeneficiary,
    TFormBeneficiaryDocument,
} from "@/Modules/Beneficiary";
import { Inertia } from "@inertiajs/inertia";
import * as yup from "yup";
import Container from "../../../../Components/Container/Container";
import { EndpointRoute, Route } from "../../../../Enums/Route";
import { useLoading } from "../../../../Modules/Common";
import { setServerError, useServerError } from "../../../../Utils/error";

const schema: yup.SchemaOf<TFormBeneficiaryDocument> = yup.object().shape({
    name: yup.string().required("Field nama dokumen pendukung wajib diisi"),
    module: yup.string().required("Field modul wajib diisi"),
    attachment: yup.string().required("Field lampiran wajib diisi"),
});

type TPropsBeneficiaryDocument = {
    data: TDataBeneficiary;
    isUpdate: boolean;
    // TODO change type
    beneficieryDocuments: any;
};

const FormBeneficiary = (props: TPropsBeneficiaryDocument): JSX.Element => {
    const { data, isUpdate = false, beneficieryDocuments } = props;
    const { isLoading, setIsLoading } = useLoading();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
    } = useForm<TFormBeneficiaryDocument>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: isUpdate
            ? {
                  //  TODO add default values
              }
            : {},
    });

    const onSubmit = handleSubmit((beneficieryDocument) => {
        if (isUpdate) {
            return Inertia.put(
                `${EndpointRoute.UpdateBeneficiaryDocument}/${data.id}`,
                beneficieryDocument,
            );
        }
        return Inertia.post(
            EndpointRoute.CreateBeneficiaryDocument,
            beneficieryDocument,
        );
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        // TODO change route
        Inertia.get(Route.Beneficiary);
    };

    const beneficieryDocumentsOption = React.useMemo<SelectOption[]>(() => {
        return (
            beneficieryDocuments?.map((beneficieryDocuments) => {
                return {
                    value: beneficieryDocuments,
                    label: beneficieryDocuments,
                };
            }) || []
        );
    }, []);

    return (
        <Main
            title="Penerima Bantuan"
            breadcrumbs={[
                {
                    label: "Penerima Bantuan",
                    href: `${Route.Beneficiary}`,
                },
                {
                    label: isUpdate
                        ? "Edit Penerima Bantuan"
                        : "Tambah Penerima Bantuan",
                    href: isUpdate
                        ? // TODO change route
                          `${Route.UpdateBeneficiary}/${data.id}`
                        : `${Route.CreateBeneficiary}`,
                },
                {
                    label: isUpdate
                        ? "Edit Dokumen Pendukung"
                        : "Tambah Dokumen Pendukung",
                    href: isUpdate
                        ? `${Route.UpdateBeneficiaryDocument}/${data.id}`
                        : `${Route.CreateBeneficiaryDocument}`,
                },
            ]}
        >
            <BoxContainer
                title={
                    <Typography.Title level={5}>
                        Tambah Dokumen Pendukung
                    </Typography.Title>
                }
            >
                <Form
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={onSubmit}
                    layout="vertical"
                >
                    <Container>
                        <Row gutter={30} justify="center">
                            <Col md={{ span: 12 }}>
                                <Row justify="start">
                                    <Col md={{ span: 24 }}>
                                        <ControlledSelectInput
                                            showSearch
                                            name="name"
                                            label="Nama Dokumen Pendukung"
                                            placeholder="Pilih Dokumen Pendukung"
                                            control={control}
                                            options={beneficieryDocumentsOption}
                                        />
                                    </Col>
                                </Row>
                                <Row justify="start">
                                    <Col md={{ span: 24 }}>
                                        <ControlledSelectInput
                                            showSearch
                                            name="module"
                                            label="Modul"
                                            placeholder="Pilih Modul"
                                            control={control}
                                            options={beneficieryDocumentsOption}
                                        />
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
                                        disabled={!isValid}
                                        type="primary"
                                        className="btn-success"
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
        </Main>
    );
};

export default FormBeneficiary;
