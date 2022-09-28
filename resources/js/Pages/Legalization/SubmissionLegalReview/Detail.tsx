import Container from "@/Components/Container/Container";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    ESubmissionLegalReviewStatus,
    TSubmissionLegalReviewDetailProps,
} from "@/Modules/LegalReview";
import { formatCurrency } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Card,
    Col,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React from "react";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

const DetailPage = (props: TSubmissionLegalReviewDetailProps): JSX.Element => {
    const {
        proposalSubmissionLegalReviews,
        submissionLegalReviews,
        submissionLegalReview,
    } = props;

    // TODO change data type
    const columns: TableColumnsType<any> = React.useMemo(
        () => [
            {
                title: "Judul Proposal",
                key: "title",
                dataIndex: "title",
            },
            {
                title: "Sektor",
                key: "sector",
                dataIndex: "sector",
            },
            {
                title: "Jumlah (Rp)",
                key: "total_budget",
                dataIndex: "total_budget",
                render: (_, record) => (
                    <Typography.Text>
                        {formatCurrency(parseInt(record.total_budget)) || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Penerima Bantuan",
                key: "beneficiary_name",
                dataIndex: "beneficiary_name",
            },
            {
                title: "Wilayah",
                key: "location_province",
                dataIndex: "location_province",
            },
        ],
        [],
    );

    const handleEdit = () => {
        return Inertia.get(
            `${Route.UpdateDistributionMemo}/${submissionLegalReview?.id}`,
        );
    };

    const handleUploadFinal = () => {};

    return (
        <Main
            title="Pengajuan Legal Review"
            breadcrumbs={[
                {
                    label: "Dashboard",
                    href: Route.Dashboard,
                },
                {
                    label: "Pengajuan Legal Review",
                    href: Route.SubmissionLegalReview,
                },
                {
                    label: "Detail Pengajuan Legal Review",
                    href: `${Route.SubmissionLegalReview}/${submissionLegalReviews?.data?.id}`,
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
                                    color="green"
                                    style={{ marginLeft: "0.75rem" }}
                                >
                                    PIC DH
                                </Tag>
                            </Col>
                            <Col span={12} style={{ textAlign: "end" }}>
                                {submissionLegalReview?.status ===
                                    ESubmissionLegalReviewStatus.PICDH && (
                                    <Space>
                                        <Button
                                            onClick={handleUploadFinal}
                                            type="primary"
                                        >
                                            Upload Pengajuan Review Final
                                        </Button>
                                    </Space>
                                )}

                                {submissionLegalReview?.status ===
                                    ESubmissionLegalReviewStatus.Draft && (
                                    <Space>
                                        <Button onClick={handleEdit}>
                                            Edit
                                        </Button>
                                    </Space>
                                )}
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
                                                No. Pengajuan Legal Review
                                            </Typography.Text>
                                        </Col>
                                        <Col span={15}>
                                            <Typography.Text>
                                                29/SMI/TJSL/2022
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
                                                Penyaluran Anggaraan CSR PT SMI
                                                dalam bentuk Bantuan Pendidikan
                                                dan atau Pelatihan berupa
                                                bantuan penyediaan sarana
                                                pembelajaran Tas Bakti Guru
                                                Kunjung kepada 200 (dua ratus)
                                                orang guru di Jawa Barat, Banten
                                                dan Riau. Penyaluran bantuan
                                                akan dilaksanakan dengan 2
                                                termin terdiri: Termin I sebesar
                                                70% sebesar Rp245.000.000 dan
                                                Termin II sebesar 30% senilai
                                                Rp105.000.000 dari total dana
                                                bantuan.
                                            </Typography.Text>
                                        </Col>
                                    </Row>

                                    <Row
                                        gutter={[16, 24]}
                                        style={{ marginBottom: "1rem" }}
                                    >
                                        <Col span={9}>
                                            <Typography.Text type="secondary">
                                                Lampiran
                                            </Typography.Text>
                                        </Col>
                                        <Col span={15}>
                                            <Typography.Text
                                                italic
                                                style={{
                                                    color: "#01058A",
                                                }}
                                            >
                                                fpkk_mesuji_rev_3_2022.pdf
                                            </Typography.Text>
                                        </Col>
                                    </Row>

                                    <Row
                                        gutter={[16, 24]}
                                        style={{ marginBottom: "1rem" }}
                                    >
                                        <Col span={9}>
                                            <Typography.Text type="secondary">
                                                PIC DIH
                                            </Typography.Text>
                                        </Col>
                                        <Col span={15}>
                                            <Typography.Text>
                                                Dr. Bahar rahmad, SH, MH
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                        </Card>

                        <Table
                            columns={columns}
                            dataSource={
                                proposalSubmissionLegalReviews?.items || []
                            }
                            rowKey={(record) => record.id.toString()}
                            pagination={{
                                current:
                                    proposalSubmissionLegalReviews?.meta?.page,
                                pageSize:
                                    proposalSubmissionLegalReviews?.meta
                                        ?.perPage,
                                total: proposalSubmissionLegalReviews?.meta
                                    ?.total,
                                pageSizeOptions: [10, 20, 50],
                                showSizeChanger: true,
                                showTotal: (
                                    total: number,
                                    range: [number, number],
                                ) =>
                                    `${range[0]}-${range[1]} of ${total} items`,
                            }}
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
                            title="Workflow / Log Feedback
                            Pengajuan Legal Review"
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
                            title="Log History File Pengajuan
                            Legal Review"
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
