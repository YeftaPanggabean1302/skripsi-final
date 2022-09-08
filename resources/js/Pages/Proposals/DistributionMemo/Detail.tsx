import Container from "@/Components/Container/Container";
import DataTable from "@/Components/DataTable/DataTable";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { EProposalType } from "@/Modules/Proposals";
import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Card,
    Checkbox,
    Col,
    Modal,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React from "react";
import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import {
    MemoStatus,
    TDataMemo,
    TPropsMemo,
} from "../../../Modules/DistributionMemo";

type TDataMemos = {
    data: TDataMemo;
};

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

const DetailPage = (props: TDataMemos): JSX.Element => {
    console.log("PROPS", props);
    const { memo, proposalMemo } = props;

    const onDelete = () => {
        Inertia.delete(
            `${EndpointRoute.DeleteDistributionMemo}/${memo?.data.id}`,
        );
    };

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                onDelete();
            },
        });
    };

    // TODO change data type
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
                key: "total",
                dataIndex: "total",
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
                key: "location",
                dataIndex: "location",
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

    const getStatusMemoColor = (status: string) => {
        switch (status) {
            case MemoStatus.DraftMemo:
                return "gold";
            case MemoStatus.NeedApproval:
                return "orange";
            case MemoStatus.ApproveMemo:
                return "green";
            default:
                return undefined;
        }
    };

    return (
        <Main
            title="Memo Penyaluran"
            breadcrumbs={[
                {
                    label: "Memo Penyaluran",
                    href: `${Route.DistributionMemo}`,
                },
                {
                    label: "Detail Memo Penyaluran",
                    href: `${Route.DistributionMemo}/${memo?.data?.id}`,
                },
            ]}
        >
            <Container>
                <Row gutter={[16, 24]} style={{ marginTop: "1rem" }}>
                    <Col span={18}>
                        <Row>
                            <Col span={12}>
                                <Typography.Text type="secondary">
                                    Status Proposal :
                                </Typography.Text>
                                <Tag
                                    color={getStatusMemoColor(
                                        memo?.data?.status,
                                    )}
                                    style={{ marginLeft: "0.75rem" }}
                                >
                                    {memo?.data?.status}
                                </Tag>
                            </Col>
                            <Col span={12} style={{ textAlign: "end" }}>
                                <Space>
                                    <Button>Edit</Button>

                                    <Button
                                        type="primary"
                                        danger
                                        onClick={handleDelete}
                                    >
                                        Hapus
                                    </Button>
                                </Space>
                            </Col>
                        </Row>
                        <Card
                            style={{
                                border: "1px solid #dadada",
                                marginTop: "2rem",
                            }}
                        >
                            <Row gutter={[24, 24]}>
                                <Col span={24}>
                                    <Row
                                        gutter={[16, 24]}
                                        style={{ marginBottom: "1rem" }}
                                    >
                                        <Col span={9}>
                                            <Typography.Text type="secondary">
                                                No
                                            </Typography.Text>
                                        </Col>
                                        <Col span={15}>
                                            <Typography.Text>
                                                {memo?.data?.memo_number || "-"}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                    <Row
                                        gutter={[16, 24]}
                                        style={{ marginBottom: "1rem" }}
                                    >
                                        <Col span={9}>
                                            <Typography.Text type="secondary">
                                                Tahapan
                                            </Typography.Text>
                                        </Col>
                                        <Col span={15}>
                                            <Typography.Text>
                                                {`${memo?.data?.batch} - ${memo?.data?.year}`}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                    <Row
                                        gutter={[16, 24]}
                                        style={{ marginBottom: "1rem" }}
                                    >
                                        <Col span={9}>
                                            <Typography.Text type="secondary">
                                                Perihal
                                            </Typography.Text>
                                        </Col>
                                        <Col span={15}>
                                            <Typography.Text>
                                                {memo?.data?.description}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                    <Row
                                        gutter={[16, 24]}
                                        style={{ marginBottom: "1rem" }}
                                    >
                                        <Col span={9}>
                                            <Typography.Text type="secondary">
                                                Lampiran Memo
                                            </Typography.Text>
                                        </Col>
                                        <Col span={15}>
                                            <Typography.Text
                                                italic
                                                style={{
                                                    color: "#01058A",
                                                }}
                                            >
                                                {memo?.data?.attachment}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                        </Card>

                        <Typography.Title
                            level={4}
                            style={{ marginTop: "20px" }}
                        >
                            Daftar Proposal (Status Approve Proposal)
                        </Typography.Title>

                        {/* <DataTable
                            loading={false}
                            columns={columns}
                            data={proposalMemo}
                            enableRowSelection={false}
                            actions={{
                                hideFilter: true,
                            }}
                        /> */}

                        <Typography.Title
                            level={4}
                            style={{ marginTop: "20px" }}
                        >
                            Rekap per Sektor (Proposal yang Dipilih)
                        </Typography.Title>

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
                    </Col>
                    <Col span={6}>
                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Workflow / Log Feedback Memo"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <Row gutter={5}>
                                <Col span={7}>
                                    <Typography.Text
                                        style={{ color: "#01048A" }}
                                    >
                                        Anda
                                    </Typography.Text>
                                </Col>
                                <Col span={10}>
                                    <Typography.Text type="secondary">
                                        Menambahkan Proposal
                                    </Typography.Text>
                                </Col>
                                <Col span={7}>
                                    <Typography.Text type="secondary">
                                        13 April 2022
                                    </Typography.Text>
                                </Col>
                            </Row>
                        </Card>
                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Log History File Memo"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <Row gutter={5}>
                                <Col span={7}>
                                    <Typography.Text
                                        style={{ color: "#01048A" }}
                                    >
                                        Anda
                                    </Typography.Text>
                                </Col>
                                <Col span={10}>
                                    <Typography.Text type="secondary">
                                        Menambahkan Proposal
                                    </Typography.Text>
                                </Col>
                                <Col span={7}>
                                    <Typography.Text type="secondary">
                                        13 April 2022
                                    </Typography.Text>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </Main>
    );
};

export default DetailPage;
