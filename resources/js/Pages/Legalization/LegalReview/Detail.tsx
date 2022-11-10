import React from "react";
import { Inertia } from "@inertiajs/inertia";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    Button,
    Card,
    Col,
    Modal,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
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
import { checkPermission } from "@/Utils/utils";
import { TDataUser } from "@/Modules/User";
import { Permission } from "@/Enums/Permission";
import { Role } from "@/Enums/Role";

type TPropsLegalReviewDetail = {
    data: TDataLegalReviewDetail;
    user: {
        info: TDataUser;
    };
};

const workflowColumns: TableColumnsType<TLegalReviewActivity> = [
    {
        title: "Tanggal",
        dataIndex: "created_at",
        key: "created_at",
    },
    {
        title: "User",
        dataIndex: "causer_name",
        key: "causer_name",
    },
    {
        title: "Role",
        dataIndex: "causer_role_name",
        key: "causer_role_name",
    },
    {
        title: "Keterangan",
        dataIndex: "description",
        key: "description",
    },
];

const DetailPage = (props: TPropsLegalReviewDetail) => {
    const { data } = props;
    const { permissions } = props.user.info.role;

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
            render: (record, row, i) => {
                return (
                    <Typography.Link
                        key={i}
                        style={{
                            color: "#01048A",
                            cursor: "pointer",
                        }}
                        target="_blank"
                        href={row.upload_file_url}
                        italic
                    >
                        {record}
                    </Typography.Link>
                );
            },
        },
    ];

    const reviewColumns: TableColumnsType<TLegalReviewAttachment> = [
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
                <div key={i}>{data.pks.attachment_sheets.length - i - 1}</div>
            ),
        },
        {
            title: "Lampiran",
            dataIndex: "upload_file",
            key: "upload_file",
            render: (record, row, i) => (
                <Typography.Link
                    key={i}
                    style={{
                        color: "#01048A",
                        cursor: "pointer",
                    }}
                    target="_blank"
                    href={row.upload_file_url}
                    italic
                >
                    {record}
                </Typography.Link>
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
                Inertia.delete(`${EndpointRoute.LegalReviewDelete}/${data.id}`);
            },
        });
    };

    return (
        <>
            <Main
                title="Detail Legal Review"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Legal Review", href: Route.LegalReview },
                    { label: "Detail Legal Review", href: null },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]}>
                        <Col span={24}>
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

                                                    {checkPermission(
                                                        permissions,
                                                        Permission.hapusLegalReview,
                                                    ) && (
                                                            <Button
                                                                danger
                                                                onClick={handleDelete}
                                                                type="primary"
                                                            >
                                                                Hapus
                                                            </Button>
                                                        )}
                                                </>
                                            )}
                                        {data.status ===
                                            ELegalReviewStatus.FEEDBACK_LEGAL_REVIEW &&
                                            checkPermission(
                                                permissions,
                                                Permission.editLegalReview,
                                            ) && (
                                                <Button
                                                    type="ghost"
                                                    href={`${Route.LegalReviewRevision}/${data.id}`}
                                                >
                                                    Revisi
                                                </Button>
                                            )}
                                        {data.status ===
                                            ELegalReviewStatus.APPROVAL_LEGAL_REVIEW &&
                                            props.user.info.role.id ===
                                            Number(data.phases?.role_id) &&
                                            props.user.info.role.name ===
                                            Role.DH_DIVISION_HEAD && (
                                                <Button
                                                    type="primary"
                                                    href={`${Route.LegalReview}/${data.id}${Route.LegalReviewApproval}`}
                                                >
                                                    Keputusan Kepala DH
                                                </Button>
                                            )}
                                        {data.status ===
                                            ELegalReviewStatus.APPROVAL_LEGAL_REVIEW &&
                                            props.user.info.role.id ===
                                            Number(data.phases?.role_id) &&
                                            props.user.info.role.name ===
                                            Role.TJSL_STAFF && (
                                                <Button
                                                    type="ghost"
                                                    href={`${Route.LegalReview}/${data.id}${Route.LegalReviewApproval}`}
                                                >
                                                    Keputusan Staff TJSL
                                                </Button>
                                            )}
                                        {data.status ===
                                            ELegalReviewStatus.LEGAL_REVIEW_UPLOAD_FINAL &&
                                            checkPermission(
                                                permissions,
                                                Permission.uploadLegalReviewFinal,
                                            ) && (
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
                                                    Lampiran Draft PKS
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Link
                                                    target="_blank"
                                                    href={
                                                        data
                                                            .attachment_final_submissions
                                                            ?.length > 0 &&
                                                        data
                                                            .attachment_final_submissions[0]
                                                            .upload_file_url
                                                    }
                                                    style={{
                                                        color: "#01048A",
                                                        cursor: "pointer",
                                                    }}
                                                    italic
                                                >
                                                    {data
                                                        .attachment_final_submissions
                                                        ?.length > 0 &&
                                                        data
                                                            .attachment_final_submissions[0]
                                                            .upload_file}
                                                </Typography.Link>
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
                                                <Typography.Link
                                                    style={{
                                                        color: "#01048A",
                                                        cursor: "pointer",
                                                    }}
                                                    target="_blank"
                                                    href={
                                                        data.attachment_finals
                                                            ?.length
                                                            ? data
                                                                .attachment_finals[0]
                                                                .upload_file_url
                                                            : data
                                                                .attachment_sheets[0]
                                                                .upload_file_url
                                                    }
                                                    italic
                                                >
                                                    {data.attachment_finals
                                                        ?.length
                                                        ? data
                                                            .attachment_finals[0]
                                                            .upload_file
                                                        : data
                                                            .attachment_sheets[0]
                                                            .upload_file}
                                                </Typography.Link>
                                            </Col>
                                        </Row>
                                        {data.status ===
                                            ELegalReviewStatus.FEEDBACK_LEGAL_REVIEW && (
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{ marginBottom: "1rem" }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Feedback
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {
                                                                data.approvals?.[0]
                                                                    .notes
                                                            }
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                            )}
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
                                    rowKey="id"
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
                                    dataSource={data.pks.attachment_sheets}
                                    rowKey="id"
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
                                    rowKey="id"
                                    pagination={false}
                                />
                            </BoxContainer>
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
