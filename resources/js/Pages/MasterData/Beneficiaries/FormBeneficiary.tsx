import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import { Main } from "../../../Layouts/Main";

import BoxContainer from "@/Components/Container/BoxContainer";
import { TDataBeneficiary, TFormBeneficiary } from "@/Modules/Beneficiary";
import { Inertia } from "@inertiajs/inertia";
import * as yup from "yup";
import Container from "../../../Components/Container/Container";
import ControlledTextInput from "../../../Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "../../../Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "../../../Enums/Route";
import { useLoading } from "../../../Modules/Common";
import { setServerError, useServerError } from "../../../Utils/error";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TFormBeneficiary> = yup.object().shape({
    beneficiary_number: yup.string().required("Field No wajib diisi"),
    company_name: yup.string().required("Field name wajib diisi"),
    pic_name1: yup.string().required("Field PIC 1 wajib diisi"),
    pic_name2: yup.string().required("Field PIC 2 wajib diisi"),
    bank_ref_name: yup.string().required("Field Nama Akun wajib diisi"),
    address: yup.string().required("Field Alamat wajib diisi"),
    bank_account_number: yup
        .number()
        .required("Field Nomor Rekening wajib diisi")
        .typeError("Field Nomor Rekening harus berupa angka "),
    bank_name: yup.string().required("Field Bank wajib diisi"),
    bank_branch_office: yup.string().required("Field Cabang wajib diisi"),
    position1: yup.string().required("Field Jabatan 1 wajib diisi"),
    position2: yup.string().required("Field Jabatan 2 wajib diisi"),
});

type TPropsBeneficiary = {
    data: TDataBeneficiary;
    isUpdate: boolean;
};

const FormBeneficiary = (props: TPropsBeneficiary): JSX.Element => {
    const { data, isUpdate = false } = props;
    const { isLoading, setIsLoading } = useLoading();

    const { handleSubmit, control, setError } = useForm<TFormBeneficiary>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: isUpdate
            ? {
                  ...props.data,
              }
            : {},
    });

    const onSubmit = handleSubmit((beneficiary) => {
        setIsLoading(true);
        beneficiary.bank_account_number =
            beneficiary.bank_account_number.toString();
        if (isUpdate) {
            return Inertia.put(
                `${EndpointRoute.UpdateBeneficiary}/${data.id}`,
                beneficiary,
                {
                    onFinish: () => {
                        setIsLoading(false);
                    },
                },
            );
        }
        return Inertia.post(EndpointRoute.CreateBeneficiary, beneficiary);
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.get(
            isUpdate
                ? `${Route.Beneficiary}/${data?.id}`
                : `${Route.Beneficiary}`,
        );
    };

    const title = isUpdate
        ? "Edit Penerima Bantuan"
        : "Tambah Penerima Bantuan";

    const headerFormTitle = isUpdate
        ? "Edit Penerima Bantuan"
        : "Tambah Penerima Bantuan";

    return (
        <Main title={title}>
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    {
                        label: "Daftar Penerima Bantuan",
                        href: `${Route.Beneficiary}`,
                    },
                    {
                        label: title,
                        href: isUpdate
                            ? `${Route.UpdateBeneficiary}/${data.id}`
                            : `${Route.CreateBeneficiary}`,
                    },
                ]}
            >
                <Form
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={onSubmit}
                    layout="vertical"
                    disabled={isLoading}
                >
                    <Row
                        align="middle"
                        justify="end"
                        style={{ marginBottom: "10px" }}
                    >
                        <Space direction="horizontal">
                            <Button
                                className="btn-outline"
                                onClick={cancelHandler}
                            >
                                Batal
                            </Button>

                            <Button
                                loading={isLoading}
                                type="primary"
                                htmlType="submit"
                            >
                                Kirim
                            </Button>
                        </Space>
                    </Row>
                    <BoxContainer
                        title={
                            <Typography.Title
                                style={{ color: "white" }}
                                level={5}
                            >
                                {headerFormTitle}
                            </Typography.Title>
                        }
                    >
                        <Container>
                            <Row gutter={30}>
                                <Col md={{ span: 12 }}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="company_name"
                                                label="Nama Penerima Bantuan"
                                                placeholder="Nama Penerima Bantuan"
                                            />
                                        </Col>
                                    </Row>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="pic_name1"
                                                label="PIC 1"
                                                placeholder="PIC 1"
                                            />
                                        </Col>
                                    </Row>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="pic_name2"
                                                label="PIC 2"
                                                placeholder="PIC 2"
                                            />
                                        </Col>
                                    </Row>

                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="beneficiary_number"
                                                label="No"
                                                placeholder="Nomor, Contoh: 12/SMI/TJSL/2022"
                                            />
                                        </Col>
                                    </Row>
                                </Col>

                                <Col md={{ span: 12 }}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="address"
                                                label="Alamat"
                                                placeholder="Alamat"
                                            />
                                        </Col>
                                    </Row>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="position1"
                                                label="Jabatan"
                                                placeholder="Jabatan"
                                            />
                                        </Col>
                                    </Row>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="position2"
                                                label="Jabatan"
                                                placeholder="Jabatan"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>

                            <Row>
                                <Typography.Paragraph>
                                    Rekening Penerima Bantuan
                                </Typography.Paragraph>
                            </Row>

                            <Row gutter={30}>
                                <Col md={{ span: 12 }}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="bank_ref_name"
                                                label="Nama Akun"
                                                placeholder="Nama Akun"
                                            />
                                        </Col>
                                    </Row>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="bank_account_number"
                                                label="Nomor Rekening"
                                                type="number"
                                                placeholder="Nomor Rekening"
                                            />
                                        </Col>
                                    </Row>
                                </Col>

                                <Col md={{ span: 12 }}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="bank_name"
                                                label="Bank"
                                                placeholder="Bank"
                                            />
                                        </Col>
                                    </Row>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="bank_branch_office"
                                                label="Cabang"
                                                placeholder="Cabang"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                        </Container>
                    </BoxContainer>
                </Form>
            </MainContent>
        </Main>
    );
};

export default FormBeneficiary;
