import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { MemoStatus, TDataFormMemo } from "@/Modules/DistributionMemo";
import { TDataProposal } from "@/Modules/Proposals";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Col,
    Form,
    Input,
    Row,
    Space,
    Table,
    TableColumnsType,
    Typography,
} from "antd";
import React from "react";
import { useForm } from "react-hook-form";

const Create = (props) => {
    console.log("PROPS", props);
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const [selectedRows, setSelectedRows] = React.useState([]);

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TDataFormMemo>({
        mode: "onChange",
    });

    const onSubmit = handleSubmit((data) => {
        const updatedData: any = {
            ...data,
            attachment: data.upload_file,
            proposalArray: selectedRows?.map((row) => ({
                id_proposal: row.id,
                total: row.total_budget,
            })),
            status: MemoStatus.DraftMemo,
        };

        Inertia.post(`${EndpointRoute.CreateDistributionMemo}`, updatedData, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    const columns: TableColumnsType<any> = React.useMemo(
        () => [
            {
                title: "Judul Proposal",
                key: "title",
                dataIndex: "title",
                sorter: true,
            },
            {
                title: "Tipe",
                key: "type",
                dataIndex: "type",
                sorter: false,
            },
            {
                title: "Sektor",
                key: "sector",
                dataIndex: "sector",
                sorter: false,
            },
            {
                title: "Jumlah",
                key: "total_budget",
                dataIndex: "total_budget",
                sorter: false,
            },
            {
                title: "Pengusul",
                key: "proposer",
                dataIndex: "proposer",
                sorter: false,
            },
            {
                title: "Wilayah",
                key: "location_province",
                dataIndex: "location_province",
                sorter: false,
            },
        ],
        [],
    );

    // TODO change data type
    const recapColumns: TableColumnsType<any> = React.useMemo(
        () => [
            {
                title: "Sektor",
                key: "sector_name",
                dataIndex: "sector_name",
                sorter: false,
                width: 300,
            },
            {
                title: "Jumlah (RP)",
                key: "total",
                dataIndex: "total",
                sorter: false,
                width: 200,
            },
            {
                title: "Sub Total (Rp)",
                key: "subTotal",
                dataIndex: "subTotal",
                sorter: false,
            },
        ],
        [],
    );

    const cancelHandler = () => {};

    const onSearch = (value: string) => console.log(value);

    return (
        <>
            <Main
                title="Memo Penyaluran"
                breadcrumbs={[
                    { label: "Memo Penyaluran", href: Route.DistributionMemo },
                    { label: "Tambah Memo Penyaluran", href: null },
                ]}
            >
                <Form
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={onSubmit}
                    layout="vertical"
                >
                    <Row align="middle" justify="space-between">
                        <HeaderTitle title="Tambah Penerima Bantuan" />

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
                                Detail Memo Penyaluran
                            </Typography.Title>
                        }
                    >
                        <Container>
                            <Row gutter={30}>
                                <Col span={8}>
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
                                </Col>
                                <Col span={8}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="batch"
                                                label="Nama Penerima Bantuan"
                                                placeholder="Nama Penerima Bantuan"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                                <Col span={8}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="year"
                                                label="Tahun"
                                                placeholder="Tahun"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                            <Row gutter={30}>
                                <Col span={24}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextAreaInput
                                                control={control}
                                                name="description"
                                                label="Perihal"
                                                placeholder="Perihal"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                            <Row gutter={30}>
                                <Col span={24} style={{ display: "flex" }}>
                                    <Typography.Text
                                        style={{
                                            margin: "5px 1rem 5px 0",
                                        }}
                                    >
                                        Lampiran Memo
                                    </Typography.Text>
                                    <ControlledFileInput
                                        placeholder="Tambah File"
                                        label=""
                                        control={control}
                                        name="upload_file"
                                        labelCol={{ xs: 24 }}
                                        module="upload_file"
                                    />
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
                                <Col>
                                    <Input.Search
                                        placeholder="Cari"
                                        onSearch={onSearch}
                                        style={{ width: 200 }}
                                    />
                                </Col>
                            </Row>
                        }
                    >
                        {console.log(props.proposalMemo)}
                        <Table
                            columns={columns}
                            dataSource={props.proposalMemo.items}
                            rowSelection={{
                                type: "checkbox",
                                onChange: (
                                    selectedRowKeys: React.Key[],
                                    selectedRows: TDataProposal[],
                                ) => {
                                    setSelectedRows(selectedRows);
                                },
                            }}
                            pagination={{
                                current: props.proposalMemo.meta.page,
                                pageSize: props.proposalMemo.meta.perPage,
                                total: props.proposalMemo.meta.total,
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

                    {/* <BoxContainer
                        title={
                            <Typography.Title level={5}>
                                Rekap per Sektor (Proposal yang Dipilih)
                            </Typography.Title>
                        }
                    >
                        <Table
                            columns={recapColumns}
                            expandable={{
                                expandedRowRender: (record) => (
                                    <div style={{ display: "flex" }}>
                                        <span
                                            style={{
                                                width: "285px",
                                                marginLeft: "60px",
                                            }}
                                        >
                                            Alfreds Futterkiste
                                        </span>
                                        <span
                                            style={{
                                                width: "200px",
                                            }}
                                        >
                                            Maria Anders
                                        </span>
                                        <span>Germany</span>
                                    </div>
                                ),
                                rowExpandable: () => true,
                            }}
                            dataSource={[
                                {
                                    sector_name: "asdasd",
                                    total: 25000,
                                    subTotal: 25000,
                                },
                            ]}
                            footer={() => (
                                <div
                                    style={{
                                        backgroundColor: "#E7E8F2",
                                        padding: "14px 16px",
                                        display: "flex",
                                        fontWeight: "bold",
                                    }}
                                >
                                    <span
                                        style={{
                                            width: "300px",
                                            textAlign: "right",
                                        }}
                                    >
                                        Total
                                    </span>
                                    <span
                                        style={{
                                            textAlign: "right",
                                            width: "102px",
                                        }}
                                    >
                                        10
                                    </span>
                                    <span style={{ marginLeft: "127px" }}>
                                        220.000.000
                                    </span>
                                </div>
                            )}
                        />
                    </BoxContainer> */}
                </Form>
            </Main>
        </>
    );
};

export default Create;
