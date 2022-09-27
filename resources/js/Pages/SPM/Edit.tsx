import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { TDataFormMemo, TDataSPM } from "@/Modules/SPM";
import { setServerError, useServerError } from "@/Utils/error";
import { formatCurrency } from "@/Utils/utils";
import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import {
    Table,
    TableColumnsType,
    TableProps,
    Button,
    Col,
    Form,
    Row,
    Space,
    Typography,
} from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const dummyProposalNumber = [
    {
        label: "234/TJSL/SMI/03/02/2022 - Bantuan peralatan pendukung",
        value: 2020,
    },
    {
        label: "234/TJSL/SMI/03/02/2022 - Bantuan peralatan pendukung",
        value: 2021,
    },
    {
        label: "234/TJSL/SMI/03/02/2022 - Bantuan peralatan pendukung",
        value: 2022,
    },
];

const dummyPaymentMethod = [
    {
        label: "BRI",
        value: 2020,
    },
    {
        label: "BNI",
        value: 2021,
    },
    {
        label: "BSI",
        value: 2022,
    },
];

// TODO change data type
const schema: yup.SchemaOf<TDataFormMemo> = yup.object().shape({});

const Edit = (props) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const [selectedRows, setSelectedRows] = React.useState({
        items: [],
    });

    const {
        handleSubmit,
        control,
        watch,
        formState: { isValid },
        // TODO change data type
    } = useForm<TDataFormMemo>({
        mode: "onChange",
        // TODO uncomment after adding validation
        // resolver: yupResolver(schema),
    });

    const handleSave = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateSPM, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleDraft = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.put(EndpointRoute.CreateSPM, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    const columns: TableColumnsType<TDataSPM> = React.useMemo(
        () => [
            {
                title: "Nama Dokumen Pendukung",
                key: "title",
                dataIndex: "title",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text underline type="secondary">
                        {record.title || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                key: "attachment",
                dataIndex: "attachment",
                sorter: false,
                render: (_, record) => (
                    <Typography.Text
                        underline
                        type="secondary"
                        italic
                        style={{
                            color: "#01058A",
                        }}
                    >
                        {record.title || "-"}
                    </Typography.Text>
                ),
            },
        ],
        [],
    );

    return (
        <>
            <Main
                title="Edit SPM"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar SPM", href: Route.SPM },
                    { label: "Detail SPM", href: `${Route.SPM}/${props.id}` },
                    { label: "Edit SPM", href: null },
                ]}
            >
                <Form colon={false} style={{ width: "100%" }} layout="vertical">
                    <Row align="middle" justify="space-between">
                        <HeaderTitle title="Edit Surat Perintah Membayar (SPM)" />

                        <Space direction="horizontal">
                            <Button
                                loading={isLoading}
                                disabled={!isValid}
                                type="default"
                                onClick={handleDraft}
                                style={{ border: "1px solid #01048A" }}
                            >
                                Simpan
                            </Button>
                            <Button
                                type="primary"
                                onClick={handleSave}
                                style={{ backgroundColor: "#01048A" }}
                            >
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
                                <Col span={12}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="memo_number"
                                                label="Nomor"
                                                placeholder="Nomor"
                                            />
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginTop: "15px" }}
                                    >
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text type="secondary">
                                                Penerima Bantuan
                                            </Typography.Text>
                                        </Col>
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text>
                                                Universitas Indonesia - Ristek
                                            </Typography.Text>
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginTop: "15px" }}
                                    >
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text type="secondary">
                                                Assessment
                                            </Typography.Text>
                                        </Col>
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text
                                                italic
                                                style={{
                                                    color: "#01058A",
                                                }}
                                            >
                                                assessment_pt_antarajaya.pdf
                                            </Typography.Text>
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginTop: "15px" }}
                                    >
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text type="secondary">
                                                Memo Pengajuan
                                            </Typography.Text>
                                        </Col>
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text>
                                                Peningkatan Kesehatan
                                            </Typography.Text>
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginTop: "15px" }}
                                    >
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextAreaInput
                                                control={control}
                                                name="payment"
                                                label="Pembayaran"
                                                labelCol={{ xs: 24 }}
                                                placeholder="Pembayaran"
                                                disabled={isLoading}
                                            />
                                        </Col>
                                    </Row>
                                </Col>

                                <Col span={12}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledSelectInput
                                                showSearch
                                                name="title"
                                                label="Nomor Proposal- Judul Proposal"
                                                placeholder="Pilih Nomor Proposal - Judul Proposal"
                                                optionFilterProp="children"
                                                control={control}
                                                options={dummyProposalNumber}
                                            />
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginTop: "15px" }}
                                    >
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text type="secondary">
                                                FPKK
                                            </Typography.Text>
                                        </Col>
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text
                                                italic
                                                style={{
                                                    color: "#01058A",
                                                }}
                                            >
                                                fpkk_tahap_2_bantuan_peralatan.pdf
                                            </Typography.Text>
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginTop: "15px" }}
                                    >
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text type="secondary">
                                                BAST
                                            </Typography.Text>
                                        </Col>
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text
                                                italic
                                                style={{
                                                    color: "#01058A",
                                                }}
                                            >
                                                bast_ui_bantuan_peralatan.pdf
                                            </Typography.Text>
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginTop: "15px" }}
                                    >
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text type="secondary">
                                                Jumlah Bantuan
                                            </Typography.Text>
                                        </Col>
                                        <Col md={{ span: 12 }}>
                                            <Typography.Text>
                                                {formatCurrency(33725000000)}
                                            </Typography.Text>
                                        </Col>
                                    </Row>

                                    <Row
                                        justify="start"
                                        style={{ marginTop: "15px" }}
                                    >
                                        <Col md={{ span: 24 }}>
                                            <ControlledSelectInput
                                                showSearch
                                                name="paymentMethod"
                                                label="Metode Pembayaran"
                                                placeholder="Pilih metode pembayaran"
                                                optionFilterProp="children"
                                                control={control}
                                                options={dummyPaymentMethod}
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>

                            <Row gutter={30}>
                                <Col
                                    md={{ span: 6 }}
                                    style={{ display: "flex" }}
                                >
                                    <Typography.Text
                                        style={{
                                            margin: "5px 1rem 5px 0",
                                        }}
                                    >
                                        Lampiran SPM
                                    </Typography.Text>
                                    <ControlledFileInput
                                        placeholder="Tambah File"
                                        label=""
                                        control={control}
                                        name="upload_file"
                                        labelCol={{ xs: 24 }}
                                        module="upload_file"
                                        prefix={watch("batch")}
                                        fileVersion={1}
                                        accept=".pdf"
                                    />
                                </Col>

                                <Col md={{ span: 6 }}>
                                    <Button
                                        icon={
                                            <img
                                                src="/images/download.svg"
                                                style={{ marginRight: "10px" }}
                                            />
                                        }
                                        style={{
                                            color: "#01048A",
                                            borderColor: "#01048A",
                                        }}
                                    >
                                        Download Template SPM
                                    </Button>
                                </Col>
                            </Row>
                        </Container>
                    </BoxContainer>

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
                            </Row>
                        }
                    >
                        <Table
                            rowSelection={{
                                type: "checkbox",
                                onChange: (
                                    selectedRowKeys: React.Key[],
                                    selectedRows: TDataSPM[],
                                ) => {
                                    setSelectedRows({
                                        items: selectedRows,
                                    });
                                },
                                getCheckboxProps: (record: TDataSPM) => ({
                                    name: record.title,
                                }),
                            }}
                            columns={columns}
                            // TODO change dataSource
                            // dataSource={spm?.items}
                            dataSource={[]}
                            rowKey={(record) => record.id.toString()}
                            pagination={{
                                // current: spm?.meta?.page,
                                // pageSize: spm?.meta?.perPage,
                                // total: spm?.meta?.total,
                                current: 1,
                                pageSize: 1,
                                total: 1,
                                pageSizeOptions: [10, 20, 50],
                                showSizeChanger: true,
                                showTotal: (
                                    total: number,
                                    range: [number, number],
                                ) =>
                                    `${range[0]}-${range[1]} of ${total} items`,
                            }}
                        />
                    </BoxContainer>
                </Form>
            </Main>
        </>
    );
};

export default Edit;
