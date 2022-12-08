import LogActivityCard from "@/Components/Card/LogActivityCard";
import LogFileCard from "@/Components/Card/LogFileCard";
import LogReminderCard from "@/Components/Card/LogReminderCard";
import Container from "@/Components/Container/Container";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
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

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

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

    const getStatusBastColor = (status: string) => {
        switch (status) {
            case EBastStatus.Draft:
                return "red";
            case EBastStatus.Feedback:
                return "yellow";
            case EBastStatus.Process:
                return "orange";
            case EBastStatus.Approval:
            case EBastStatus.UploadFinal:
            case EBastStatus.Done:
                return "green";
            default:
                return undefined;
        }
    };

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
            <Main
                title="Detail Proposal"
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
                        <Col span={18}>
                            <Row>
                                <Col span={12}>
                                    <Typography.Text type="secondary">
                                        Status BAST :
                                    </Typography.Text>
                                    <Tag
                                        color={statusBASTColors[bast.status]}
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
                                                Keputusan BAST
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
                                                Upload BAST Final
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
                                                            color: "#01058A",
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
                                                        bast?.additional_files
                                                            .attachment_rab
                                                            ?.upload_file_url
                                                    }
                                                >
                                                    <Typography.Text
                                                        italic
                                                        style={{
                                                            color: "#01058A",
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
                                                        bast?.additional_files
                                                            .attachment_account
                                                            ?.upload_file_url
                                                    }
                                                >
                                                    <Typography.Text
                                                        italic
                                                        style={{
                                                            color: "#01058A",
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
                                                        bast?.additional_files
                                                            .attachment_receipt
                                                            ?.upload_file_url
                                                    }
                                                >
                                                    <Typography.Text
                                                        italic
                                                        style={{
                                                            color: "#01058A",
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
                                                style={{ marginBottom: "1rem" }}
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
                                                                color: "#01058A",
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
                                        {bast.status === EBastStatus.Feedback &&
                                            bast?.feedback_note && (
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
                                                            {bast.feedback_note}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                            )}
                                    </Col>
                                </Row>
                            </Card>
                        </Col>
                        <Col span={6}>
                            <LogActivityCard
                                title="Workflow / Log Masukan BAST"
                                height="22rem"
                                logs={logs}
                                style={{
                                    borderBottom: "0px",
                                    borderRadius: "2px 2px 0 0",
                                }}
                            />
                            <LogFileCard
                                title="Log History File BAST"
                                height="22rem"
                                logs={props.attachmentLogs}
                                style={{
                                    borderBottom: "0px",
                                    borderRadius: "2px 2px 0 0",
                                }}
                            />
                            <LogReminderCard
                                title="Log Reminder BAST"
                                logs={props.reminder_logs}
                                height="22rem"
                                style={{
                                    borderRadius: "0 0 2px 2px",
                                }}
                            />
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
