import LogActivityCard from "@/Components/Card/LogActivityCard";
import LogFileCard from "@/Components/Card/LogFileCard";
import LogReminderCard from "@/Components/Card/LogReminderCard";
import LogCollapse from "@/Components/Collapse/LogCollapse";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TPropsProgramMonitoringDetail } from "@/Modules/ProgramMonitoring";
import { checkPermission } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Card, Col, Modal, Row, Space, Tag, Typography } from "antd";
import React from "react";

const DetailPage = (props: TPropsProgramMonitoringDetail) => {
    const { data } = props;

    const permissions = props.user.info.role.permissions;

    const isShowEdit = checkPermission(
        permissions,
        Permission.editPemantauanProgram,
    );

    const isShowDelete = checkPermission(
        permissions,
        Permission.hapusPemantauanProgram,
    );

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.ProgramMonitoring}/${data.id}`);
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

    return (
        <>
            <Main title="Pemantauan Program">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        {
                            label: "Daftar Pemantauan Program TJSL",
                            href: Route.ProgramMonitoring,
                        },
                        { label: "Detail Pemantauan Program TJSL", href: null },
                    ]}
                >
                    <Row gutter={[16, 24]}>
                        <Col span={24}>
                            <Space
                                direction="vertical"
                                size={16}
                                style={{ width: "100%" }}
                            >
                                <Row align="middle">
                                    <Col span={12}>
                                        <Typography.Text type="secondary">
                                            Progress Program TJSL :
                                        </Typography.Text>
                                        <Tag
                                            color={"yellow"}
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {data?.progress} %
                                        </Tag>
                                    </Col>
                                    <Col span={12} style={{ textAlign: "end" }}>
                                        <Space>
                                            {isShowEdit && (
                                                <Button
                                                    type="ghost"
                                                    onClick={() =>
                                                        Inertia.visit(
                                                            `${Route.UpdateProgramMonitoring}/${data?.id}`,
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </Button>
                                            )}

                                            {isShowDelete && (
                                                <Button
                                                    danger
                                                    onClick={handleDelete}
                                                    type="primary"
                                                >
                                                    Hapus
                                                </Button>
                                            )}
                                        </Space>
                                    </Col>
                                </Row>

                                <BorderedContainer
                                    type="inner"
                                    title="Detail Program Monitoring"
                                >
                                    <Row>
                                        <Col span={24}>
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
                                                        {data?.proposal_number ||
                                                            "-"}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Judul
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data?.title || "-"}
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
                                                        {data?.beneficiary_company_name ||
                                                            "-"}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Pembuat Laporan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data?.user_name || "-"}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Lokasi Bantuan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        Desa{" "}
                                                        {
                                                            data?.locations
                                                                ?.village
                                                        }{" "}
                                                        Kecamatan{" "}
                                                        {
                                                            data?.locations
                                                                ?.district
                                                        }
                                                        ,{" "}
                                                        {data?.locations?.city},
                                                        Provinsi{" "}
                                                        {
                                                            data?.locations
                                                                ?.province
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
                                                        Lampiran Laporan
                                                        Pemantauan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Link
                                                        target="_blank"
                                                        href={
                                                            data?.attachment
                                                                ?.upload_file_url
                                                        }
                                                        italic
                                                        style={{
                                                            color: "var(--blue-primary-5)",
                                                        }}
                                                    >
                                                        {data?.attachment
                                                            ?.upload_file ||
                                                            "-"}
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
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
                            header="Workflow/Log Pemantauan Program"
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
                            header="Log History File Pemantauan Program"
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
                            header="Log Reminder Pemantauan Program"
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
