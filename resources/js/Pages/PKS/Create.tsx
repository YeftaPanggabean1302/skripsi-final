import { yupResolver } from "@hookform/resolvers/yup";
import {
    Button,
    Col,
    Form,
    Modal,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import { Inertia } from "@inertiajs/inertia";
import * as yup from "yup";

import { Main } from "@/Layouts/Main";

import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import {
    PKSDocumentStatus,
    TCreatePKS,
    TDataPKS,
    TPKSDocument,
} from "@/Modules/PKS";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import { Link } from "@inertiajs/inertia-react";

const schema: yup.SchemaOf<TCreatePKS> = yup.object().shape({
    about: yup.string(),
    pic_name2: yup.string(),
    number_pks: yup.string(),
    upload_file: yup.string(),
    proposal_number: yup.string(),
});

type TPropsPKS = {
    data: TDataPKS;
};

const CreatePKS = (props: TPropsPKS): JSX.Element => {
    const { data } = props;
    const { isLoading, setIsLoading } = useLoading();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
    } = useForm<TCreatePKS>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((pks) => {
        return Inertia.post(EndpointRoute.CreatePKS, pks);
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const saveHandler = () => null;

    const sendHandler = () => null;

    const getStatusFPKKDocumentColor = (status: string) => {
        switch (status) {
            case PKSDocumentStatus.Draft:
                return "red";
            case PKSDocumentStatus.Feedback:
                return "yellow";
            case PKSDocumentStatus.Verified:
                return "green";
            default:
                return undefined;
        }
    };

    const handleDeletePKSDocument = (documentId: number) => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`/pks/${data?.id}/delete/${documentId}`);
            },
        });
    };

    const columns: TableColumnsType<TPKSDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "name",
                key: "name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#01058A",
                        }}
                    >
                        {record.attachment?.upload_file}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                dataIndex: "status",
                key: "status",
                render: (value, record) => (
                    <Tag color={getStatusFPKKDocumentColor(record.status)}>
                        {record.status}
                    </Tag>
                ),
            },
            {
                title: "Feedback Dokumen Pendukung",
                dataIndex: "feedback",
                key: "feedback",
            },
            {
                title: "Aksi",
                dataIndex: "action",
                key: "action",
                render: (value, record) => (
                    <img
                        src="/images/remove-icon.svg"
                        onClick={() => handleDeletePKSDocument(record?.id)}
                    />
                ),
            },
        ],
        [],
    );

    return (
        <Main
            title="Daftar Perjanjian Kerjasama (PKS)"
            breadcrumbs={[
                {
                    label: "Dashboard",
                    href: Route.PKS,
                },
                {
                    label: "Daftar FPKK",
                    href: `${Route.PKS}/${data.id}`,
                },
                {
                    label: "Tambah FPKK",
                    href: `${Route.PKS}/create`,
                },
            ]}
        >
            <Form
                colon={false}
                style={{ width: "100%" }}
                onFinish={onSubmit}
                layout="vertical"
            >
                <Row align="middle" justify="space-between">
                    <HeaderTitle title="Tambah Perjanjian Kerjasama (PKS)" />

                    <Space direction="horizontal">
                        <Button
                            loading={isLoading}
                            disabled={!isValid}
                            onClick={saveHandler}
                        >
                            Simpan
                        </Button>
                        <Button type="primary" onClick={sendHandler}>
                            Kirim
                        </Button>
                    </Space>
                </Row>
                <BoxContainer
                    title={
                        <Typography.Title level={5}>
                            Detail Surat Perintah Membayar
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
                                            name="number_pks"
                                            label="Nomor"
                                            placeholder="SPM-34/SMI/DU/DSP/0422"
                                        />
                                    </Col>
                                </Row>
                                <Row justify="start">
                                    <Col md={{ span: 24 }}>
                                        <ControlledTextInput
                                            control={control}
                                            name="proposal_number"
                                            label="Nomor Proposal - Judul Proposal"
                                            placeholder="234/TJSL/SMI/03/02/2022 - Bantuan peralatan pendukung"
                                        />
                                    </Col>
                                </Row>
                                <Row justify="start">
                                    <Col md={{ span: 24 }}>
                                        <ControlledTextInput
                                            control={control}
                                            name="pic_name2"
                                            label="Nomor Proposal - Judul Proposal"
                                            placeholder="234/TJSL/SMI/03/02/2022 - Bantuan peralatan pendukung"
                                        />
                                    </Col>
                                </Row>
                            </Col>

                            <Col md={{ span: 12 }}>
                                <Row justify="start">
                                    <Col md={{ span: 24 }}>
                                        <ControlledTextAreaInput
                                            control={control}
                                            name="about"
                                            label="Tentang"
                                            placeholder="Tentang"
                                        />
                                    </Col>
                                </Row>
                                <Row justify="start">
                                    <Col md={{ span: 24 }}>
                                        <ControlledFileInput
                                            placeholder="Tambah File"
                                            label="Lampiran SPM"
                                            control={control}
                                            name="upload_file"
                                            labelCol={{ xs: 24 }}
                                            module="upload_file"
                                            prefix="pks"
                                            fileVersion={1}
                                        />
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                    </Container>
                </BoxContainer>
            </Form>

            <BoxContainer
                title={
                    <Row justify="space-between" align="middle">
                        <Col>
                            <Typography.Title
                                level={5}
                                style={{ marginBottom: 0 }}
                            >
                                Daftar Dokumen Pendukung
                            </Typography.Title>
                        </Col>
                        <Col>
                            <Button type="primary" className="btn-primary">
                                <Link
                                    href={`${Route.PKS}/${data.id}/add_document`}
                                >
                                    <PlusOutlined className="data-table-menu__add-button__icon" />
                                    Tambah Dokumen
                                </Link>
                            </Button>
                        </Col>
                    </Row>
                }
                style={{ marginTop: "20px" }}
                className="support-document-list"
            >
                <Table columns={columns} dataSource={[]} />
            </BoxContainer>
        </Main>
    );
};

export default CreatePKS;
