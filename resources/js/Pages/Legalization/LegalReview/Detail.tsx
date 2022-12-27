import React from "react";
import { Inertia } from "@inertiajs/inertia";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { Button, Card, Col, Modal, Row, Space, Tag, Typography } from "antd";
import { ExclamationCircleFilled } from "@ant-design/icons";
import {
    ELegalReviewStatus,
    statusLegalReviewColors,
    TDataLegalReviewDetail,
} from "@/Modules/LegalReview";
import { checkPermission } from "@/Utils/utils";
import { TDataUser } from "@/Modules/User";
import { Permission } from "@/Enums/Permission";
import { Role } from "@/Enums/Role";
import MainContent from "@/Components/Container/MainContent";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import LogCollapse from "@/Components/Collapse/LogCollapse";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";
import LogActivityList from "@/Components/List/LogActivity";
import BorderedContainer from "@/Components/Container/BorderedContainer";

type TPropsLegalReviewDetail = {
    data: TDataLegalReviewDetail;
    user: {
        info: TDataUser;
    };
};

const DetailPage = (props: TPropsLegalReviewDetail) => {
    const { data } = props;
    const { permissions } = props.user.info.role;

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
            <Main title="Detail Legal Review">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Legal Review", href: Route.LegalReview },
                        { label: "Detail Legal Review", href: null },
                    ]}
                >
                    <Row gutter={[16, 24]}>
                        <Col span={24}>
                            <Space
                                direction="vertical"
                                size="large"
                                style={{ width: "100%" }}
                            >
                                <Row align="middle">
                                    <Col span={12}>
                                        <Typography.Text type="secondary">
                                            Status Legal Review :
                                        </Typography.Text>
                                        <Tag
                                            color={
                                                statusLegalReviewColors[
                                                    data.status
                                                ]
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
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
                                                            onClick={
                                                                handleDelete
                                                            }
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
                                                    Number(
                                                        data.phases?.role_id,
                                                    ) &&
                                                props.user.info.role.name ===
                                                    Role.DH_DIVISION_HEAD && (
                                                    <Button
                                                        type="primary"
                                                        href={`${Route.LegalReview}/${data.id}${Route.LegalReviewApproval}`}
                                                    >
                                                        Persetujuan Kepala DH
                                                    </Button>
                                                )}
                                            {data.status ===
                                                ELegalReviewStatus.APPROVAL_LEGAL_REVIEW &&
                                                props.user.info.role.id ===
                                                    Number(
                                                        data.phases?.role_id,
                                                    ) &&
                                                props.user.info.role.name ===
                                                    Role.TJSL_STAFF && (
                                                    <Button
                                                        type="ghost"
                                                        href={`${Route.LegalReview}/${data.id}${Route.LegalReviewApproval}`}
                                                    >
                                                        Persetujuan Staff TJSL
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

                                <BorderedContainer
                                    type="inner"
                                    title="Detail Legal Review"
                                >
                                    <Row gutter={[24, 24]}>
                                        <Col span={24}>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Nomor Legal Review
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.legal_review_number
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
                                                        Nomor Memo DSP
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
                                                        Nomor Proposal
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.pks
                                                                .proposal_label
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
                                                            data.pks
                                                                .attachment_sheets
                                                                ?.length > 0 &&
                                                            data.pks
                                                                .attachment_sheets[0]
                                                                .upload_file_url
                                                        }
                                                        style={{
                                                            color: "var(--blue-primary-5)",
                                                            cursor: "pointer",
                                                        }}
                                                        italic
                                                    >
                                                        {data.pks
                                                            .attachment_sheets
                                                            ?.length > 0 &&
                                                            data.pks
                                                                .attachment_sheets[0]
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
                                                            color: "var(--blue-primary-5)",
                                                            cursor: "pointer",
                                                        }}
                                                        target="_blank"
                                                        href={
                                                            data
                                                                .attachment_finals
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
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Lampiran Pendukung
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    {data.additional_files.map(
                                                        (file, i) => (
                                                            <div
                                                                key={file.id}
                                                                style={{
                                                                    marginBottom:
                                                                        "4px",
                                                                }}
                                                            >
                                                                <div>
                                                                    <Typography.Text>
                                                                        (
                                                                        {
                                                                            file.description
                                                                        }
                                                                        )
                                                                    </Typography.Text>
                                                                </div>

                                                                <Typography.Link
                                                                    style={{
                                                                        color: "var(--blue-primary-5)",
                                                                        cursor: "pointer",
                                                                    }}
                                                                    target="_blank"
                                                                    href={
                                                                        file.upload_file_url
                                                                    }
                                                                    italic
                                                                >
                                                                    {
                                                                        file.upload_file
                                                                    }
                                                                </Typography.Link>
                                                            </div>
                                                        ),
                                                    )}
                                                </Col>
                                            </Row>
                                            {data.status ===
                                                ELegalReviewStatus.FEEDBACK_LEGAL_REVIEW && (
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Masukan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {
                                                                data
                                                                    .approvals?.[0]
                                                                    .notes
                                                            }
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                            )}
                                        </Col>
                                    </Row>
                                </BorderedContainer>
                            </Space>
                        </Col>
                    </Row>
                </MainContent>
                <LogSidebar>
                    <LogCollapse>
                        <LogCollapse.Panel
                            header="Workflow/Log Masukan Legal Review"
                            key="1"
                        >
                            <LogActivityList
                                logs={data.activities.map((activity) => ({
                                    causer_name: activity.causer_name,
                                    description: activity.description,
                                    created_at: activity.created_at,
                                }))}
                            />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log History File Legal Review"
                            key="2"
                        >
                            <LoghistoryFile
                                logs={data.attachments.map((attachment) => ({
                                    causer_name: attachment.causer_name,
                                    attachment: {
                                        upload_file: attachment.upload_file,
                                        upload_file_url:
                                            attachment.upload_file_url,
                                    },
                                    created_at: attachment.created_at,
                                }))}
                            />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log Reminder Legal Review"
                            key="3"
                        >
                            <LogReminderList logs={data.reminder_logs} />
                        </LogCollapse.Panel>
                    </LogCollapse>
                </LogSidebar>
            </Main>
        </>
    );
};

export default DetailPage;
