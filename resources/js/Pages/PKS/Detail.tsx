import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import PKSCard from "@/Components/Detail/PKS/PKSCard";
import PKSHeader from "@/Components/Detail/PKS/PKSHeader";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TDataPKS, TPKSDocument } from "@/Modules/PKS";
import { PlusOutlined } from "@ant-design/icons";
import { Link } from "@inertiajs/inertia-react";
import { Button, Col, Row, Table, TableColumnsType, Typography } from "antd";
import React from "react";
import {
    IPaginateResponse,
    LogActivity,
    LogReminder,
    TLogAttachment,
} from "@/Modules/Common";
import { TDataUser } from "@/Modules/User";
import LogActivityCard from "@/Components/Card/LogActivityCard";
import LogFileCard from "@/Components/Card/LogFileCard";
import LogReminderCard from "@/Components/Card/LogReminderCard";
import MainContent from "@/Components/Container/MainContent";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import LogCollapse from "@/Components/Collapse/LogCollapse";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";

type TPropsPKS = {
    data: TDataPKS;
    list_beneficiary_documents: IPaginateResponse<TPKSDocument>;
    user: {
        info: TDataUser;
    };
    attachmentLogs: TLogAttachment[];
    logs: LogActivity[];
    reminder_logs: LogReminder[];
    download_template_verbal: string;
};

const DetailPage = (props: TPropsPKS): JSX.Element => {
    const { data, list_beneficiary_documents } = props;
    const { permissions } = props.user.info.role;
    const roleId = props.user.info.role.id;
    const roleName = props.user.info.role.name;
    const rolePhaseId = data.phases?.role_id;

    const columns: TableColumnsType<TPKSDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "support_documents_name",
                key: "support_documents_name",
                render: (value, record, i) => (
                    <Typography.Text type="secondary" underline key={i}>
                        {record.support_documents_name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record, i) => (
                    <Typography.Link
                        key={i}
                        italic
                        style={{
                            color: "var(--blue-primary-5)",
                        }}
                        target="_blank"
                        {...(record.attachment?.upload_file_url && {
                            href: record.attachment?.upload_file_url,
                        })}
                    >
                        {record.attachment?.upload_file}
                    </Typography.Link>
                ),
            },
        ],
        [],
    );

    return (
        <Main title="Perjanjian Kerjasama">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar PKS",
                        href: Route.PKS,
                    },
                    {
                        label: "Detail PKS",
                        href: `${Route.PKS}/${data?.id}`,
                    },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]}>
                        <Col span={24}>
                            <PKSHeader
                                pks={data}
                                permissions={permissions}
                                roleId={roleId}
                                rolePhaseId={rolePhaseId}
                                roleName={roleName}
                                templateVerbalLink={
                                    props.download_template_verbal
                                }
                            />

                            <PKSCard pks={data} />

                            <BoxContainer
                                title={
                                    <Row justify="space-between" align="middle">
                                        <Col>
                                            <Typography.Title
                                                level={5}
                                                style={{
                                                    marginBottom: 0,
                                                    color: "white",
                                                }}
                                            >
                                                Daftar Dokumen Pendukung
                                            </Typography.Title>
                                        </Col>
                                        <Col>
                                            <Button
                                                type="primary"
                                                className="btn-primary"
                                            >
                                                <Link
                                                    href={`${Route.Beneficiary}/${data.beneficiary_id}/add_document`}
                                                >
                                                    <PlusOutlined className="data-table-menu__add-button__icon" />
                                                    Tambah Dokumen
                                                </Link>
                                            </Button>
                                        </Col>
                                    </Row>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={columns}
                                    dataSource={
                                        list_beneficiary_documents.items
                                    }
                                    rowKey="id"
                                />
                            </BoxContainer>
                        </Col>
                    </Row>
                </Container>
            </MainContent>
            <LogSidebar>
                <LogCollapse>
                    <LogCollapse.Panel
                        header="Workflow / Log Masukan PKS"
                        key="1"
                    >
                        <LogActivityList logs={props.logs} />
                    </LogCollapse.Panel>
                    <LogCollapse.Panel header="Log History File PKS" key="2">
                        <LoghistoryFile logs={props.attachmentLogs} />
                    </LogCollapse.Panel>
                    <LogCollapse.Panel header="Log Reminder PKS" key="3">
                        <LogReminderList logs={props.reminder_logs} />
                    </LogCollapse.Panel>
                </LogCollapse>
            </LogSidebar>
        </Main>
    );
};

export default DetailPage;
