import LogCollapse from "@/Components/Collapse/LogCollapse";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { EBastStatus, TDataBAST } from "@/Modules/BAST";
import { statusBASTColors } from "@/Modules/BAST/Data/Status";
import { LogActivity, LogReminder, TLogAttachment } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Card, Col, Modal, Row, Space, Tag, Typography } from "antd";
import React from "react";

type TPropsBASTDetail = {
    data: {
        data: TDataBAST;
    };
    user: TUserInfo;
    logs: LogActivity[];
    attachmentLogs: TLogAttachment[];
    reminder_logs: LogReminder[];
};

const DetailPage = (props: TPropsBASTDetail) => {
    const {
        data: { data: bast },
        logs,
    } = props;

    const permissions = props.user.info.role.permissions;

    const isDraft =
        checkPermission(permissions, Permission.editBast) &&
        bast.status === EBastStatus.Draft;

    const isShowRevision =
        checkPermission(permissions, Permission.editBast) &&
        bast.status === EBastStatus.Feedback;

    const isShowUploadFinal =
        checkPermission(permissions, Permission.uploadBastFinal) &&
        bast.status === EBastStatus.UploadFinal;

    const isShowDecision =
        checkPermission(permissions, Permission.keputusanBast) &&
        bast.status === EBastStatus.Process;

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`${EndpointRoute.DeleteBAST}/${bast?.id}`);
            },
        });
    };

    return (
        <>
            <Main title="Detail Proposal">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar BAST", href: Route.BAST },
                        { label: "Detail BAST", href: null },
                    ]}
                >
                    <Container>
                        <Row
                            gutter={[16, 24]}
                            style={{
                                minHeight: "100%",
                                flex: 1,
                            }}
                        >
                            <Col span={24}>
                                <Row align="middle">
                                    <Col span={12}>
                                        <Typography.Text type="secondary">
                                            Status BAST :
                                        </Typography.Text>
                                        <Tag
                                            color={
                                                statusBASTColors[bast.status]
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {bast.status} BAST
                                        </Tag>
                                    </Col>
                                    <Col span={12} style={{ textAlign: "end" }}>
                                        <Space>
                                            {isShowDecision && (
                                                <Button
                                                    type="primary"
                                                    onClick={() =>
                                                        Inertia.visit(
                                                            `${Route.DecisionBAST}/${bast.id}`,
                                                        )
                                                    }
                                                >
                                                    Persetujuan BAST
                                                </Button>
                                            )}

                                            {isShowUploadFinal && (
                                                <Button
                                                    type="primary"
                                                    onClick={() =>
                                                        Inertia.visit(
                                                            `${Route.FinalBast}/${bast.id}`,
                                                        )
                                                    }
                                                >
                                                    Upload Final BAST
                                                </Button>
                                            )}

                                            {isDraft && (
                                                <>
                                                    <Button
                                                        type="ghost"
                                                        onClick={() =>
                                                            Inertia.visit(
                                                                `${Route.UpdateBAST}/${bast.id}`,
                                                            )
                                                        }
                                                    >
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        type="primary"
                                                        danger
                                                        onClick={handleDelete}
                                                    >
                                                        hapus
                                                    </Button>
                                                </>
                                            )}

                                            {isShowRevision && (
                                                <Button
                                                    type="ghost"
                                                    onClick={() =>
                                                        Inertia.visit(
                                                            `${Route.UpdateBAST}/${bast.id}`,
                                                        )
                                                    }
                                                >
                                                    Revisi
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
                                                        Nomor BAST
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {bast.bast_number}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Nomor / Judul Proposal
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {bast.proposal_name}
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
                                                        {bast.company_name}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Pihak Kedua
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {bast.secondary_party}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Lampiran BAST
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <a
                                                        href={
                                                            bast?.attachment
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        <Typography.Text
                                                            italic
                                                            style={{
                                                                color: "#007AA9",
                                                            }}
                                                        >
                                                            {
                                                                bast?.attachment
                                                                    ?.upload_file
                                                            }
                                                        </Typography.Text>
                                                    </a>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Lampiran RAB
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <a
                                                        href={
                                                            bast
                                                                ?.additional_files
                                                                .attachment_rab
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        <Typography.Text
                                                            italic
                                                            style={{
                                                                color: "#007AA9",
                                                            }}
                                                        >
                                                            {
                                                                bast
                                                                    ?.additional_files
                                                                    .attachment_rab
                                                                    ?.upload_file
                                                            }
                                                        </Typography.Text>
                                                    </a>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Lampiran Rekening
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <a
                                                        href={
                                                            bast
                                                                ?.additional_files
                                                                .attachment_account
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        <Typography.Text
                                                            italic
                                                            style={{
                                                                color: "#007AA9",
                                                            }}
                                                        >
                                                            {
                                                                bast
                                                                    ?.additional_files
                                                                    .attachment_account
                                                                    ?.upload_file
                                                            }
                                                        </Typography.Text>
                                                    </a>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Lampiran Receipt
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <a
                                                        href={
                                                            bast
                                                                ?.additional_files
                                                                .attachment_receipt
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        <Typography.Text
                                                            italic
                                                            style={{
                                                                color: "#007AA9",
                                                            }}
                                                        >
                                                            {
                                                                bast
                                                                    ?.additional_files
                                                                    .attachment_receipt
                                                                    ?.upload_file
                                                            }
                                                        </Typography.Text>
                                                    </a>
                                                </Col>
                                            </Row>
                                            {bast.additional_files
                                                .attachment_invoice && (
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Lampiran Invoice
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <a
                                                            href={
                                                                bast
                                                                    ?.additional_files
                                                                    .attachment_invoice
                                                                    ?.upload_file_url
                                                            }
                                                        >
                                                            <Typography.Text
                                                                italic
                                                                style={{
                                                                    color: "#007AA9",
                                                                }}
                                                            >
                                                                {
                                                                    bast
                                                                        ?.additional_files
                                                                        .attachment_invoice
                                                                        ?.upload_file
                                                                }
                                                            </Typography.Text>
                                                        </a>
                                                    </Col>
                                                </Row>
                                            )}
                                            {bast.status ===
                                                EBastStatus.Feedback &&
                                                bast?.feedback_note && (
                                                    <Row
                                                        gutter={[16, 24]}
                                                        style={{
                                                            marginBottom:
                                                                "1rem",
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
                                                                    bast.feedback_note
                                                                }
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>
                                                )}
                                        </Col>
                                    </Row>
                                </Card>
                            </Col>
                        </Row>
                    </Container>
                </MainContent>
                <LogSidebar>
                    <LogCollapse>
                        <LogCollapse.Panel
                            header="Workflow / Log Masukan BAST"
                            key="1"
                        >
                            <LogActivityList logs={logs} />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log History File BAST"
                            key="2"
                        >
                            <LoghistoryFile logs={props.attachmentLogs} />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel header="Log Reminder BAST" key="3">
                            <LogReminderList logs={props.reminder_logs} />
                        </LogCollapse.Panel>
                    </LogCollapse>
                </LogSidebar>
            </Main>
        </>
    );
};

export default DetailPage;
