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
import { LogActivity, LogReminder, TLogAttachment } from "@/Modules/Common";
import {
    EFPKKStatus,
    EHeadcountStatus,
    FPKKPhase,
    statusFPKKColors,
    TDataFPKK,
} from "@/Modules/FPKK";
import { TDataHeadcountDisplay } from "@/Modules/Headcount";
import { TDataUser } from "@/Modules/User";
import { checkPermission, toCurrency } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Card, Col, Modal, Row, Space, Tag, Typography } from "antd";
import React from "react";

interface IPropsDetailFPKK {
    data: {
        data: TDataFPKK;
    };
    headcountData?: {
        data: TDataHeadcountDisplay;
    };
    user: {
        info: TDataUser;
    };
    currentPhase: {
        data: FPKKPhase;
    };
    logs: LogActivity[];
    attachmentLogs: TLogAttachment[];
    reminder_logs: LogReminder[];
}

const DetailPage = (props: IPropsDetailFPKK) => {
    const { data, headcountData, user } = props;

    const handleRevision = () => {
        Inertia.visit(`${Route.RevisionFPKK}/${data?.data.id}`);
    };

    const handleEdit = () => {
        Inertia.visit(`${Route.UpdateFPKK}/${data?.data.id}`);
    };

    const handleUploadFPKK = () => {
        Inertia.visit(`${Route.UploadFinalFPKK}/${data?.data.id}`);
    };

    const handleFPKKApproval = () => {
        Inertia.visit(`${Route.FPKK}/${data?.data.id}${Route.ApproveFPKK}`);
    };

    const handleHeadcountApproval = () => {
        Inertia.visit(
            `${Route.FPKK}/${data?.data.id}${Route.ApproveFPKKHeadcount}`,
        );
    };

    const handleAddHeadcount = () => {
        Inertia.visit(
            `${Route.FPKK}/${data?.data.id}${Route.CreateHeadcountFPKK}`,
        );
    };

    const handleDeleteFPKK = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`${EndpointRoute.DeleteFPKK}/${data.data.id}`);
            },
        });
    };

    const getCurrentPhasePermission = () => {
        const currentPhaseUserId = props.currentPhase?.data?.user_id;
        if (!currentPhaseUserId) {
            return +props.currentPhase?.data?.role_id === user?.info?.role?.id;
        } else {
            return +props.currentPhase?.data?.user_id === user?.info?.id;
        }
    };

    const currentPhasePermission = getCurrentPhasePermission();

    const isHasPermissionAddHeadCount =
        checkPermission(
            user.info.role.permissions,
            Permission.menambahBebanHeadcount,
        ) &&
        data.data.status === EFPKKStatus.Process &&
        !data.data?.headcount_status;

    const isHasPermissionReviseHeadCount =
        checkPermission(
            user.info.role.permissions,
            Permission.menambahBebanHeadcount,
        ) &&
        data.data.status === EFPKKStatus.Process &&
        data.data?.headcount_status === EFPKKStatus.Feedback;

    const isHasPermissionDecideHeadCount =
        checkPermission(
            user.info.role.permissions,
            Permission.menyetujuiBebanHeadcount,
        ) &&
        data.data.status === EFPKKStatus.Process &&
        data.data?.headcount_status === EFPKKStatus.Approval;

    const isHasPermissionApproveFPKK =
        checkPermission(user.info.role.permissions, Permission.keputusanFpkk) &&
        data.data.status === EFPKKStatus.Approval &&
        currentPhasePermission;

    const isHasPermissionUploadFinalFPKK =
        checkPermission(
            user.info.role.permissions,
            Permission.uploadFpkkFinal,
        ) && data.data.status === EFPKKStatus.UploadFinal;

    const isHasPermissionEditFPKK =
        checkPermission(user.info.role.permissions, Permission.editFpkk) &&
        data.data.status === EFPKKStatus.Draft &&
        data.data.proposer_role_name === user.info.role.name;

    const isHasPermissionReviseFPKK =
        checkPermission(user.info.role.permissions, Permission.editFpkk) &&
        data.data.status === EFPKKStatus.Feedback &&
        data.data.proposer_role_name === user.info.role.name;

    const isHasPermissionDeleteFPKK =
        checkPermission(user.info.role.permissions, Permission.hapusFpkk) &&
        data.data.status === EFPKKStatus.Draft &&
        data.data.proposer_role_name === user.info.role.name;

    return (
        <>
            <Main title="Detail Formulir Persetujuan Kegiatan Kesekretariatan">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar FPKK", href: Route.FPKK },
                        {
                            label: "Detail FPKK",
                            href: `${Route.FPKK}/${data?.data.id}`,
                        },
                    ]}
                >
                    <Container>
                        <Row gutter={[16, 24]}>
                            <Col span={24}>
                                <Row align="middle">
                                    <Col span={8}>
                                        <Typography.Text type="secondary">
                                            Status FPKK :
                                        </Typography.Text>
                                        <Tag
                                            color={
                                                statusFPKKColors[
                                                    data?.data.status
                                                ]
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {data.data.status}
                                        </Tag>
                                    </Col>

                                    <Col span={16} style={{ textAlign: "end" }}>
                                        <Space>
                                            {isHasPermissionAddHeadCount && (
                                                <Button
                                                    type="primary"
                                                    onClick={handleAddHeadcount}
                                                >
                                                    Tambah Headcount
                                                </Button>
                                            )}

                                            {isHasPermissionReviseHeadCount && (
                                                <Button
                                                    type="primary"
                                                    onClick={handleAddHeadcount}
                                                >
                                                    Revisi Headcount
                                                </Button>
                                            )}
                                            {isHasPermissionDecideHeadCount && (
                                                <Button
                                                    type="primary"
                                                    style={{
                                                        backgroundColor:
                                                            "#007AA9",
                                                    }}
                                                    onClick={
                                                        handleHeadcountApproval
                                                    }
                                                >
                                                    Persetujuan Headcount
                                                </Button>
                                            )}

                                            {isHasPermissionApproveFPKK && (
                                                <Button
                                                    type="primary"
                                                    style={{
                                                        backgroundColor:
                                                            "#007AA9",
                                                    }}
                                                    onClick={handleFPKKApproval}
                                                >
                                                    Persetujuan FPKK
                                                </Button>
                                            )}
                                            {isHasPermissionUploadFinalFPKK && (
                                                <Button
                                                    type="primary"
                                                    style={{
                                                        backgroundColor:
                                                            "#007AA9",
                                                    }}
                                                    onClick={handleUploadFPKK}
                                                >
                                                    Upload Final FPKK
                                                </Button>
                                            )}

                                            {isHasPermissionEditFPKK && (
                                                <Button onClick={handleEdit}>
                                                    Edit
                                                </Button>
                                            )}
                                            {isHasPermissionReviseFPKK && (
                                                <Button
                                                    onClick={handleRevision}
                                                >
                                                    Revisi
                                                </Button>
                                            )}

                                            {isHasPermissionDeleteFPKK && (
                                                <Button
                                                    danger
                                                    type="primary"
                                                    onClick={handleDeleteFPKK}
                                                >
                                                    Hapus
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
                                    <Row gutter={[24, 24]}>
                                        <Col span={24}>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Nomor FPKK
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.data.fpkk_number}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Nomor / Judul Proposal
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.data
                                                                .proposal_name
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Lampiran Assessment
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Link
                                                        href={
                                                            data.data
                                                                .assessment_attachment
                                                                ?.upload_file_url
                                                        }
                                                        target="_blank"
                                                        className="purple-text"
                                                        italic
                                                    >
                                                        {
                                                            data.data
                                                                .assessment_attachment
                                                                ?.upload_file
                                                        }
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Nomor Memo Penyaluran
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.data.memo_number}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Lampiran Memo Penyaluran
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Link
                                                        href={
                                                            data.data
                                                                .memo_attachment
                                                                ?.upload_file_url
                                                        }
                                                        target="_blank"
                                                        className="purple-text"
                                                        italic
                                                    >
                                                        {
                                                            data.data
                                                                .memo_attachment
                                                                ?.upload_file
                                                        }
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Tanggal Memo Penyaluran
                                                        Disetujui
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.data
                                                                .memo_updated_at
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Nama Kegiatan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.data
                                                                .activity_name
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        RIncian Kegiatan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.data
                                                                .activity_description
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Waktu Pelaksanaan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.data
                                                                .implementation_start_date
                                                        }{" "}
                                                        -{" "}
                                                        {
                                                            data.data
                                                                .implementation_end_date
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Lampiran FPKK
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Link
                                                        href={
                                                            data.data.attachment
                                                                .upload_file_url
                                                        }
                                                        target="_blank"
                                                        className="purple-text"
                                                        italic
                                                    >
                                                        {
                                                            data.data.attachment
                                                                .upload_file
                                                        }
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
                                            {data.data.status ===
                                                EFPKKStatus.Feedback && (
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={7}>
                                                        <Typography.Text type="secondary">
                                                            Masukan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {
                                                                data.data
                                                                    .feedback_note
                                                            }
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                            )}
                                        </Col>
                                    </Row>
                                </Card>

                                {headcountData && (
                                    <>
                                        <Typography.Title
                                            level={4}
                                            style={{ marginTop: "30px" }}
                                        >
                                            Headcount
                                        </Typography.Title>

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
                                                        style={{
                                                            marginBottom:
                                                                "1rem",
                                                        }}
                                                    >
                                                        <Col span={7}>
                                                            <Typography.Text type="secondary">
                                                                Beban Headcount
                                                            </Typography.Text>
                                                        </Col>
                                                        <Col span={15}>
                                                            <Typography.Text>
                                                                {
                                                                    headcountData
                                                                        ?.data
                                                                        .name
                                                                }
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>

                                                    <Row
                                                        gutter={[16, 24]}
                                                        style={{
                                                            marginBottom:
                                                                "1rem",
                                                        }}
                                                    >
                                                        <Col span={7}>
                                                            <Typography.Text type="secondary">
                                                                Jumlah
                                                            </Typography.Text>
                                                        </Col>
                                                        <Col span={15}>
                                                            <Typography.Text>
                                                                {toCurrency(
                                                                    headcountData
                                                                        ?.data
                                                                        .budget,
                                                                )}
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>

                                                    <Row
                                                        gutter={[16, 24]}
                                                        style={{
                                                            marginBottom:
                                                                "1rem",
                                                        }}
                                                    >
                                                        <Col span={7}>
                                                            <Typography.Text type="secondary">
                                                                Terpakai
                                                            </Typography.Text>
                                                        </Col>
                                                        <Col span={15}>
                                                            <Typography.Text>
                                                                {toCurrency(
                                                                    data.data
                                                                        .allocated_budget,
                                                                )}
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>

                                                    <Row
                                                        gutter={[16, 24]}
                                                        style={{
                                                            marginBottom:
                                                                "1rem",
                                                        }}
                                                    >
                                                        <Col span={7}>
                                                            <Typography.Text type="secondary">
                                                                Sisa
                                                            </Typography.Text>
                                                        </Col>
                                                        <Col span={15}>
                                                            <Typography.Text>
                                                                {toCurrency(
                                                                    headcountData
                                                                        ?.data
                                                                        .budget,
                                                                )}
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>
                                                    {data.data
                                                        .headcount_status ===
                                                        EHeadcountStatus.FEEDBACK && (
                                                        <Row
                                                            gutter={[16, 24]}
                                                            style={{
                                                                marginBottom:
                                                                    "1rem",
                                                            }}
                                                        >
                                                            <Col span={7}>
                                                                <Typography.Text type="secondary">
                                                                    Masukan
                                                                    Headcount
                                                                </Typography.Text>
                                                            </Col>
                                                            <Col span={15}>
                                                                <Typography.Text>
                                                                    {
                                                                        data
                                                                            .data
                                                                            .feedback_note
                                                                    }
                                                                </Typography.Text>
                                                            </Col>
                                                        </Row>
                                                    )}
                                                </Col>
                                            </Row>
                                        </Card>
                                    </>
                                )}
                            </Col>
                        </Row>
                    </Container>
                </MainContent>
                <LogSidebar>
                    <LogCollapse>
                        <LogCollapse.Panel
                            header="Workflow / Log Masukan FPKK"
                            key="1"
                        >
                            <LogActivityList logs={props.logs} />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log History File FPKK"
                            key="2"
                        >
                            <LoghistoryFile logs={props.attachmentLogs} />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel header="Log Reminder FPKK" key="3">
                            <LogReminderList logs={props.reminder_logs} />
                        </LogCollapse.Panel>
                    </LogCollapse>
                </LogSidebar>
            </Main>
        </>
    );
};

export default DetailPage;
