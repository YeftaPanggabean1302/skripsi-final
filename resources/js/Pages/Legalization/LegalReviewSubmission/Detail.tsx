import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    Button,
    Card,
    Col,
    Form,
    Modal,
    Row,
    Select,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import {
    ELegalReviewSubmissionStatus,
    TDataLegalReviewSubmissionDetail,
    TFormAddPicDh,
    TLegalReviewSubmissionActivity,
    TLegalReviewSubmissionAttachment,
} from "@/Modules/LegalReviewSubmission";
import BoxContainer from "@/Components/Container/BoxContainer";
import { TDataDraftPKS } from "@/Modules/DraftPKS";
import { IPaginateResponse, useLoading } from "@/Modules/Common";
import { Link } from "@inertiajs/inertia-react";
import CustomTableInput from "@/Components/Form/Inputs/TableSelectInput";
import * as yup from "yup";
import { createYupSync } from "@/Utils/utils";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsLegalReviewDetail = {
    data: TDataLegalReviewSubmissionDetail;
    list_draft_pks: IPaginateResponse<TDataDraftPKS>;
};

const proposalColumns: TableColumnsType<TDataDraftPKS> = [
    {
        title: "Judul Proposal",
        dataIndex: "proposal_title",
        key: "proposal_title",
    },
    {
        title: "Sektor",
        dataIndex: "sector",
        key: "sector",
    },
    {
        title: "Jumlah",
        dataIndex: "amount",
        key: "amount",
    },
    {
        title: "Penerima Bantuan",
        dataIndex: "beneficiary_company_name",
        key: "beneficiary_company_name",
    },
    {
        title: "Wilayah",
        dataIndex: "address",
        key: "address",
    },
];

const workflowColumns: TableColumnsType<TLegalReviewSubmissionActivity> = [
    {
        title: "Tanggal",
        dataIndex: "created_at",
        key: "created_at",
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
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, list_draft_pks } = props;

    const { isLoading, setIsLoading } = useLoading();

    const schema: yup.SchemaOf<TFormAddPicDh> = yup.object().shape({
        pic_dh_ids: yup
            .array(
                yup.object().shape({
                    pks_id: yup.number().required(),
                    user_id: yup.number().required(),
                }),
            )
            .test({
                message: "Semua Proposal wajib diisi PIC DH",
                test: (arr) => {
                    return (
                        arr?.length ===
                        list_draft_pks.items.filter((pks) =>
                            data.legalReviewSubmissionPksUser?.some(
                                (selectedPks) => selectedPks.pks_id === pks.id,
                            ),
                        ).length
                    );
                },
            }),
    });

    const yupSync = createYupSync(schema);

    const attachmentColumns: TableColumnsType<TLegalReviewSubmissionAttachment> =
        [
            {
                title: "Tanggal",
                dataIndex: "created_at",
                key: "created_at",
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

    const handleSubmitPicDh = (form) => {
        setIsLoading(true);
        return Inertia.post(
            `${Route.LegalReviewSubmission}/${data.id}${EndpointRoute.LegalReviewSubmissionAddPicDh}`,
            form,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const handleButtonEdit = () => {
        Inertia.visit(`${Route.LegalReviewSubmissionUpdate}/${data.id}`);
    };

    const handleButtonRevision = () => {
        Inertia.visit(`${Route.LegalReviewSubmissionRevision}/${data.id}`);
    };

    const handleButtonFinalUpload = () => {
        Inertia.visit(`${Route.LegalReviewSubmissionFinal}/${data.id}`);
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
                    {
                        label: "Pengajuan Legal Review",
                        href: Route.LegalReviewSubmission,
                    },
                    { label: "Detail Pengajuan Legal Review", href: null },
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
                                            ELegalReviewSubmissionStatus.APPROVAL_LEGAL_REVIEW_REQUEST && (
                                            <Button
                                                type="primary"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.LegalReviewSubmission}/${data.id}${Route.LegalReviewSubmissionApproval}`,
                                                    )
                                                }
                                            >
                                                Keputusan Legal Review
                                            </Button>
                                        )}
                                        {data.status ===
                                            ELegalReviewSubmissionStatus.DRAFT && (
                                            <Button onClick={handleButtonEdit}>
                                                Edit
                                            </Button>
                                        )}
                                        {data.status ===
                                            ELegalReviewSubmissionStatus.FEEDBACK_LEGAL_REVIEW_REQUEST && (
                                            <Button
                                                onClick={handleButtonRevision}
                                            >
                                                Revisi
                                            </Button>
                                        )}
                                        {data.status ===
                                            ELegalReviewSubmissionStatus.CREATED_LEGAL_REVIEW && (
                                            <Button
                                                onClick={
                                                    handleButtonFinalUpload
                                                }
                                            >
                                                Final Upload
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
                                                    No. Pengajuan Legal Review
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data.submission_number}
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
                                                    Lampiran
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
                                                        data
                                                            .attachment_sheets[0]
                                                            .upload_file
                                                    }
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Card>

                            <Form
                                disabled={isLoading}
                                onFinish={handleSubmitPicDh}
                            >
                                <BoxContainer
                                    title={
                                        <Typography.Title
                                            level={5}
                                            style={{ marginBottom: 0 }}
                                        >
                                            Daftar Proposal yang Diajukan Legal
                                            Review
                                        </Typography.Title>
                                    }
                                    extra={
                                        data.status ===
                                            ELegalReviewSubmissionStatus.APPROVED_LEGAL_REVIEW_REQUEST && (
                                            <Button
                                                type="primary"
                                                htmlType="submit"
                                                className="btn-primary"
                                            >
                                                Simpan
                                            </Button>
                                        )
                                    }
                                    style={{ marginTop: "20px" }}
                                    className="support-document-list"
                                >
                                    {data.status ===
                                    ELegalReviewSubmissionStatus.APPROVED_LEGAL_REVIEW_REQUEST ? (
                                        <Form.Item
                                            normalize={(value) =>
                                                value.map((e) => ({
                                                    pks_id: e.id,
                                                    user_id: e.value,
                                                }))
                                            }
                                            name="pic_dh_ids"
                                            rules={[yupSync]}
                                        >
                                            <CustomTableInput
                                                options={[
                                                    {
                                                        label: "PIC DH-1",
                                                        value: 1,
                                                    },
                                                    {
                                                        label: "PIC DH-2",
                                                        value: 2,
                                                    },
                                                    {
                                                        label: "PIC DH-3",
                                                        value: 3,
                                                    },
                                                    {
                                                        label: "PIC DH-4",
                                                        value: 4,
                                                    },
                                                    {
                                                        label: "PIC DH-5",
                                                        value: 5,
                                                    },
                                                ]}
                                                columns={proposalColumns}
                                                dataSource={list_draft_pks.items.filter(
                                                    (pks) =>
                                                        data.legalReviewSubmissionPksUser?.some(
                                                            (selectedPks) =>
                                                                selectedPks.pks_id ===
                                                                pks.id,
                                                        ),
                                                )}
                                                pagination={false}
                                            />
                                        </Form.Item>
                                    ) : (
                                        <Table
                                            columns={proposalColumns}
                                            dataSource={list_draft_pks.items.filter(
                                                (pks) =>
                                                    data.legalReviewSubmissionPksUser?.some(
                                                        (selectedPks) =>
                                                            selectedPks.pks_id ===
                                                            pks.id,
                                                    ),
                                            )}
                                            pagination={false}
                                        />
                                    )}
                                </BoxContainer>
                            </Form>

                            <BoxContainer
                                title={
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Workflow/Log Feedback Pengajuan Legal
                                        Review
                                    </Typography.Title>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={workflowColumns}
                                    dataSource={data.activities.map(
                                        (activity) => ({
                                            ...activity,
                                            key: activity.id,
                                        }),
                                    )}
                                    pagination={false}
                                />
                            </BoxContainer>

                            <BoxContainer
                                title={
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Log History File Pengajuan Legal Review
                                    </Typography.Title>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={attachmentColumns}
                                    dataSource={data.attachment_sheets.map(
                                        (attachment, i) => ({
                                            ...attachment,
                                            key: i,
                                        }),
                                    )}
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

                                    {/* <Space direction="vertical" size="middle">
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
                                    </Space> */}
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
