import React from "react";
import { Inertia } from "@inertiajs/inertia";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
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
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { ExclamationCircleFilled } from "@ant-design/icons";
import {
    ELegalReviewStatus,
    TDataLegalReviewDetail,
    TLegalReviewActivity,
    TLegalReviewApproval,
    TLegalReviewAttachment,
} from "@/Modules/LegalReview";
import BoxContainer from "@/Components/Container/BoxContainer";
import moment from "moment";

type TPropsLegalReviewDetail = {
    data: TDataLegalReviewDetail;
};

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

const workflowColumns: TableColumnsType<TLegalReviewActivity> = [
    {
        title: "Tanggal",
        dataIndex: "created_at",
        key: "created_at",
        render: (record) =>
            moment(record, "DD-MM-YYYY hh:mm:ss").format("DD MMMM YYYY"),
    },
    {
        title: "User",
        dataIndex: "causer_id",
        key: "causer_id",
    },
    {
        title: "Role",
        dataIndex: "causer_id",
        key: "causer_id",
    },
    {
        title: "Keterangan",
        dataIndex: "description",
        key: "description",
    },
];

const DetailPage = (props: TPropsLegalReviewDetail) => {
    const { data } = props;

    const attachmentColumns: TableColumnsType<TLegalReviewAttachment> = [
        {
            title: "Tanggal",
            dataIndex: "created_at",
            key: "created_at",
            render: (record) =>
                moment(record, "DD-MM-YYYY hh:mm:ss").format("DD MMMM YYYY"),
        },
        {
            title: "Revisi",
            render: (record, row, i) => (
                <div key={i}>{data.attachment_sheets.length - i - 1}</div>
            ),
        },
        {
            title: "Lampiran",
            dataIndex: "upload_file",
            key: "upload_file",
            render: (record, row, i) => (
                <Typography.Text
                    key={i}
                    style={{
                        color: "#01048A",
                        cursor: "pointer",
                    }}
                    onClick={() => null}
                    italic
                >
                    {record}
                </Typography.Text>
            ),
        },
    ];

    const reviewColumns: TableColumnsType<TLegalReviewApproval> = [
        {
            title: "Tanggal",
            dataIndex: "created_at",
            key: "created_at",
            render: (record) =>
                moment(record, "DD-MM-YYYY hh:mm:ss").format("DD MMMM YYYY"),
        },
        {
            title: "Revisi",
            render: (record, row, i) => (
                <div key={i}>{data.approvals.length - i - 1}</div>
            ),
        },
        {
            title: "Lampiran",
            dataIndex: "attachment",
            key: "attachment",
            render: (record, row, i) => (
                <Typography.Text
                    key={i}
                    style={{
                        color: "#01048A",
                        cursor: "pointer",
                    }}
                    onClick={() => null}
                    italic
                >
                    {record}
                </Typography.Text>
            ),
        },
    ];

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`${EndpointRoute.DeleteProposal}/${data}`);
            },
        });
    };

    return (
        <>
            <Main
                title="Detail Proposal"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Legal Review", href: Route.LegalReview },
                    { label: "Detail Legal Review", href: null },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]} style={{ marginTop: "2rem" }}>
                        <Col span={18}>
                            <Row>
                                <Col span={12}>
                                    <Typography.Text type="secondary">
                                        Status Proposal :
                                    </Typography.Text>
                                    <Tag style={{ marginLeft: "0.75rem" }}>
                                        {data.status}
                                    </Tag>
                                </Col>
                                <Col span={12} style={{ textAlign: "end" }}>
                                    <Space>
                                        {data.status ===
                                            ELegalReviewStatus.DRAFT && (
                                            <>
                                                <Button
                                                    type="ghost"
                                                    href={`${Route.LegalReviewUpdate}/${data.id}`}
                                                >
                                                    Edit
                                                </Button>

                                                <Button
                                                    danger
                                                    onClick={handleDelete}
                                                    type="primary"
                                                >
                                                    Hapus
                                                </Button>
                                            </>
                                        )}
                                        {data.status ===
                                            ELegalReviewStatus.FEEDBACK_LEGAL_REVIEW && (
                                            <Button
                                                type="ghost"
                                                href={`${Route.LegalReviewRevision}/${data.id}`}
                                            >
                                                Revisi
                                            </Button>
                                        )}
                                        {data.status ===
                                            ELegalReviewStatus.APPROVAL_LEGAL_REVIEW && (
                                            <Button
                                                type="primary"
                                                href={`${Route.LegalReview}/${data.id}${Route.LegalReviewApproval}`}
                                            >
                                                Keputusan Kepala DH
                                            </Button>
                                        )}
                                        {data.status ===
                                            ELegalReviewStatus.LEGAL_REVIEW_APPROVED_FROM_KADIV_DH && (
                                            <Button
                                                type="ghost"
                                                href={`${Route.LegalReview}/${data.id}${Route.LegalReviewApproval}`}
                                            >
                                                Keputusan Staff TJSL
                                            </Button>
                                        )}
                                        {data.status ===
                                            ELegalReviewStatus.LEGAL_REVIEW_APPROVED_FROM_RECEIVER && (
                                            <Button
                                                type="ghost"
                                                href={`${Route.LegalReviewFinal}/${data.id}`}
                                            >
                                                Upload Final
                                            </Button>
                                        )}
                                    </Space>
                                </Col>
                            </Row>
                            <Card
                                style={{
                                    border: "1px solid #dadada",
                                    marginTop: "2rem",
                                }}
                            >
                                <Row>
                                    <Col span={24}>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Nomor
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data.legal_review_number}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    No Memo DSP
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {
                                                        data
                                                            .legal_review_submission
                                                            .submission_number
                                                    }
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    No Proposal
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data.pks.proposal_label}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Penerima Bantuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {
                                                        data.pks
                                                            .beneficiary_company_name
                                                    }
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
                                                    {data.description}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lampiran Hasil Review Draft
                                                    PKS
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                        cursor: "pointer",
                                                    }}
                                                    onClick={() => null}
                                                    italic
                                                >
                                                    {
                                                        data.attachment_sheet_submissions[0]
                                                            .upload_file
                                                    }
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lampiran Legal Review
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                        cursor: "pointer",
                                                    }}
                                                    onClick={() => null}
                                                    italic
                                                >
                                                    {
                                                        data.attachment_sheets[0]
                                                            .upload_file
                                                    }
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Card>

                            <BoxContainer
                                title={
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Workflow/Log Feedback Legal Review
                                    </Typography.Title>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={workflowColumns}
                                    dataSource={data.activities}
                                    pagination={false}
                                />
                            </BoxContainer>

                            <BoxContainer
                                title={
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Log History File Review Draft PKS
                                    </Typography.Title>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={reviewColumns}
                                    dataSource={data.approvals}
                                    pagination={false}
                                />
                            </BoxContainer>

                            <BoxContainer
                                title={
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Log History File Legal Review
                                    </Typography.Title>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={attachmentColumns}
                                    dataSource={data.attachment_sheets}
                                    pagination={false}
                                />
                            </BoxContainer>
                        </Col>
                        <Col span={6}>
                            <div
                                style={{
                                    border: "1px solid #dadada",
                                }}
                            >
                                <Card
                                    style={{
                                        border: "0px",
                                        borderBottom: "1px solid #dadada",
                                        minHeight: "21rem",
                                        // height: "48rem",
                                    }}
                                    headStyle={{
                                        borderBottom: "1.5px solid #dadada",
                                    }}
                                    title="Log History File Legal Review"
                                >
                                    <SelectInput
                                        placeholder="Filter"
                                        label=""
                                        error=""
                                        labelCol={{ xs: 24 }}
                                        options={dummyFilter}
                                    />

                                    <Space direction="vertical" size="middle">
                                        {[
                                            {
                                                id: 1,
                                                actor: "Anda",
                                                action: "Menambahkan Proposal",
                                                date: "13 April 2022",
                                            },
                                            {
                                                id: 2,
                                                actor: "Anda",
                                                action: "Mengupdate Proposal",
                                                date: "14 April 2022",
                                            },
                                        ].map((log) => (
                                            <Row key={log.id}>
                                                <Col span={7}>
                                                    <Typography.Text
                                                        style={{
                                                            color: "#01048A",
                                                        }}
                                                    >
                                                        {log.actor}
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={10}>
                                                    <Typography.Text type="secondary">
                                                        {log.action}
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        {log.date}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                        ))}
                                    </Space>
                                </Card>
                                <Card
                                    style={{
                                        border: "0px",
                                        minHeight: "21rem",
                                        // height: "48rem",
                                    }}
                                    headStyle={{
                                        borderBottom: "1.5px solid #dadada",
                                    }}
                                    title="Workflow / Log Feedback Legal Review"
                                ></Card>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
