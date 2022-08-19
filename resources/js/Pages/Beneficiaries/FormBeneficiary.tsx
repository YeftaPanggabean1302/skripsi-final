import { yupResolver } from "@hookform/resolvers/yup";
import {
    Button,
    Col,
    Form,
    Row,
    Space,
    Table,
    TableColumnsType,
    Typography,
} from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import { Main } from "../../Layouts/Main";

import BoxContainer from "@/Components/Container/BoxContainer";
import { TDataBeneficiary, TFormBeneficiary } from "@/Modules/Beneficiary";
import { PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import * as yup from "yup";
import Container from "../../Components/Container/Container";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "../../Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "../../Enums/Route";
import { useLoading } from "../../Modules/Common";
import { TDataSupportDocument } from "../../Modules/SupportDocument";
import { setServerError, useServerError } from "../../Utils/error";

const schema: yup.SchemaOf<TFormBeneficiary> = yup.object().shape({
    company: yup.string().required("Field name wajib diisi"),
    pic_name1: yup.string().required("Field PIC 1 wajib diisi"),
    pic_name2: yup.string().required("Field PIC 2 wajib diisi"),
    bank_ref_name: yup.string().required("Field Nama Akun wajib diisi"),
    address: yup.string().required("Field Alamat wajib diisi"),
    bank_account_number: yup
        .string()
        .required("Field Nomor Rekening wajib diisi"),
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

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
    } = useForm<TFormBeneficiary>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: isUpdate
            ? {
                  ...props.data,
              }
            : {},
    });

    const onSubmit = handleSubmit((beneficiary) => {
        if (isUpdate) {
            return Inertia.put(
                `${EndpointRoute.UpdateBeneficiary}/${data.id}`,
                beneficiary,
            );
        }
        return Inertia.post(EndpointRoute.CreateBeneficiary, beneficiary);
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.get(Route.Beneficiary);
    };

    const columns: TableColumnsType<TDataSupportDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "name",
                key: "name",
                render: (value, record) => (
                    <Typography.Text>{record.name}</Typography.Text>
                ),
            },
            {
                title: "Modul",
                dataIndex: "module",
                key: "module",
            },
            {
                title: "Lampiran Dokumen",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Text>{record.module}</Typography.Text>
                ),
            },
            {
                title: "Versi",
                dataIndex: "version",
                key: "version",
                render: (value, record) => (
                    <Typography.Text>{record.version}</Typography.Text>
                ),
            },
            {
                title: "Aksi",
                key: "action",
                render: () => <Typography.Text>x</Typography.Text>,
            },
        ],
        [],
    );

    const dataSource = [];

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
                        ? `${Route.UpdateBeneficiary}/${data.id}`
                        : `${Route.CreateBeneficiary}`,
                },
            ]}
        >
            <Row align="middle" justify="space-between">
                <HeaderTitle
                    title={
                        isUpdate
                            ? "Edit Penerima Bantuan"
                            : "Tambah Penerima Bantuan"
                    }
                />

                <Space direction="horizontal">
                    <Button
                        loading={isLoading}
                        disabled={!isValid}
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
            <BoxContainer
                title={
                    <Typography.Title level={5}>
                        Detail Penerima Bantuan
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
                        <Row gutter={30}>
                            <Col md={{ span: 12 }}>
                                <Row justify="start">
                                    <Col md={{ span: 24 }}>
                                        <ControlledTextInput
                                            control={control}
                                            name="company"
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
                                Rekening Penerima Bantu
                            </Typography.Paragraph>
                        </Row>

                        <Row gutter={30}>
                            <Col md={{ span: 12 }}>
                                <Row justify="start">
                                    <Col md={{ span: 24 }}>
                                        <ControlledTextInput
                                            control={control}
                                            name="bank_account_number"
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
                </Form>
            </BoxContainer>

            <BoxContainer
                title={
                    <Typography.Title level={5}>
                        Daftar Dokumen Pendukung
                    </Typography.Title>
                }
                style={{ marginTop: "20px" }}
                className="support-document-list"
                extra={
                    <Button>
                        <Link href={Route.CreateBeneficiaryDocument}>
                            <PlusOutlined className="data-table-menu__add-button__icon" />
                            Tambah Dokumen
                        </Link>
                    </Button>
                }
            >
                <Table columns={columns} dataSource={dataSource} />
            </BoxContainer>
        </Main>
    );
};

export default FormBeneficiary;
