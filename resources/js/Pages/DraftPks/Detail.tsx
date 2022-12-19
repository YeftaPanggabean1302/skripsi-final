import LogActivityCard from "@/Components/Card/LogActivityCard";
import LogFileCard from "@/Components/Card/LogFileCard";
import LogReminderCard from "@/Components/Card/LogReminderCard";
import LogCollapse from "@/Components/Collapse/LogCollapse";
import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import DraftPKSCard from "@/Components/Detail/DraftPKS/DraftPKSCard";
import DraftPKSHeader from "@/Components/Detail/DraftPKS/DraftPKSHeader";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";
import LogSidebar from "@/Components/Sidebar/LogSidebar";

import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    IPaginateResponse,
    LogActivity,
    LogReminder,
    TLogAttachment,
} from "@/Modules/Common";
import { DraftPKSProposal, TDataDetailDraftPKS } from "@/Modules/DraftPKS";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import {
    Card,
    Col,
    Row,
    Table,
    TableColumnsType,
    TablePaginationConfig,
    Typography,
} from "antd";
import React, { useState } from "react";

type TPropsDraftPKS = {
    data: TDataDetailDraftPKS;
    list_beneficiary_documents: IPaginateResponse<DraftPKSProposal>;
    beneficiary_company_name?: string;
    beneficiary_id?: string;
    logs: LogActivity[];
    attachmentLogs: TLogAttachment[];
    reminder_logs: LogReminder[];
};

const DetailDraftPKS = (props: TPropsDraftPKS): JSX.Element => {
    const { data } = props;

    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleTableChange = (pagination: TablePaginationConfig) => {
        setFilters({
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const columns: TableColumnsType<{ [key: string]: any }> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "name",
                key: "name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#007AA9",
                        }}
                    >
                        {record.attachment}
                    </Typography.Text>
                ),
            },
        ],
        [],
    );

    return (
        <Main title="Draft Perjanjian Kerjasama">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar Draft PKS",
                        href: Route.DraftPKS,
                    },
                    {
                        label: "Detail Draft PKS",
                        href: null,
                    },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]}>
                        <Col span={24}>
                            <DraftPKSHeader pks={data} permissions={[]} />

                            <DraftPKSCard pks={data} />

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
                                    </Row>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={columns}
                                    dataSource={props.list_beneficiary_documents.items.map(
                                        (doc) => ({
                                            name: doc.support_documents_name,
                                            attachment:
                                                doc.attachment.upload_file,
                                            attachmentUrl:
                                                doc.attachment.upload_file_url,
                                        }),
                                    )}
                                    onRow={(record) => {
                                        return {
                                            onClick: () =>
                                                window.open(
                                                    record.attachmentUrl,
                                                ),
                                        };
                                    }}
                                    rowKey="id"
                                    onChange={handleTableChange}
                                    pagination={{
                                        current:
                                            props.list_beneficiary_documents
                                                .meta.page,
                                        pageSize:
                                            props.list_beneficiary_documents
                                                .meta.perPage,
                                        total: props.list_beneficiary_documents
                                            .meta.total,
                                        pageSizeOptions: [
                                            props.list_beneficiary_documents
                                                .meta.perPage,
                                        ],
                                        showSizeChanger: true,
                                    }}
                                />
                            </BoxContainer>
                        </Col>
                    </Row>
                </Container>
            </MainContent>
            <LogSidebar>
                <LogCollapse>
                    <LogCollapse.Panel
                        header="Workflow / Log Masukan Draft PKS"
                        key="1"
                    >
                        <LogActivityList logs={props.logs} />
                    </LogCollapse.Panel>
                    <LogCollapse.Panel
                        header="Log History File Draft PKS"
                        key="2"
                    >
                        <LoghistoryFile logs={props.attachmentLogs} />
                    </LogCollapse.Panel>
                    <LogCollapse.Panel header="Log Reminder Draft PKS" key="3">
                        <LogReminderList logs={props.reminder_logs} />
                    </LogCollapse.Panel>
                </LogCollapse>
            </LogSidebar>
        </Main>
    );
};

export default DetailDraftPKS;
