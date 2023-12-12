import LogCollapse from "@/Components/Collapse/LogCollapse";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import MainContent from "@/Components/Container/MainContent";
import ActionBeneficiaryDocument from "@/Components/DataTable/ActionBeneficiaryDocument";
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
import { TDataDetailDraftPKS, TDraftPKSDocument } from "@/Modules/DraftPKS";
import { TUserInfo } from "@/Modules/User";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Col,
    Row,
    Space,
    Table,
    TableColumnsType,
    TablePaginationConfig,
    Typography,
} from "antd";
import React, { useState } from "react";

type TPropsDraftPKS = {
    data: TDataDetailDraftPKS;
    list_beneficiary_documents: IPaginateResponse<TDraftPKSDocument>;
    beneficiary_company_name?: string;
    beneficiary_id?: string;
    logs: LogActivity[];
    attachmentLogs: TLogAttachment[];
    reminder_logs: LogReminder[];
    user: TUserInfo;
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

    const columns: TableColumnsType<TDraftPKSDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "support_documents_name",
                key: "support_documents_name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.support_documents_name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Link
                        italic
                        style={{
                            color: "#007AA9",
                        }}
                        href={record.attachment.upload_file_url}
                        target="_blank"
                    >
                        {record.attachment.upload_file}
                    </Typography.Link>
                ),
            },
            {
                title: "Aksi",
                dataIndex: "",
                key: "x",
                render: (value, record, i) => (
                    <ActionBeneficiaryDocument
                        record={record}
                        key={i}
                        beneficiaryId={data.beneficiary_id}
                        module="draft_pks_id"
                        moduleId={data.id}
                        moduleRoute={Route.DraftPKS}
                    />
                ),
            },
        ],
        [],
    );

    return (
        <Main title="Draft Perjanjian Kerja Sama (PKS)">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar Draft Perjanjian Kerja Sama (PKS)",
                        href: Route.DraftPKS,
                    },
                    {
                        label: "Detail Draft PKS",
                        href: null,
                    },
                ]}
            >
                <Row gutter={[0, 16]}>
                    <Col span={24}>
                        <DraftPKSHeader
                            pks={data}
                            permissions={props.user.info.role.permissions}
                        />
                    </Col>
                    <Col span={24}>
                        <Space
                            direction="vertical"
                            size="large"
                            style={{ width: "100%", display: "flex" }}
                        >
                            <DraftPKSCard pks={data} />

                            <BorderedContainer
                                type="inner"
                                title="Daftar Dokumen Pendukung"
                                bodyStyle={{
                                    padding: "0",
                                }}
                                extra={
                                    <Button
                                        type="primary"
                                        disabled={!data.beneficiary_id}
                                    >
                                        <Link
                                            href={`${Route.PKS}/beneficiaries/${data.beneficiary_id}/add-document?draft_pks_id=${data.id}`}
                                        >
                                            <PlusOutlined className="data-table-menu__add-button__icon" />
                                            Tambah Dokumen
                                        </Link>
                                    </Button>
                                }
                            >
                                <Table
                                    className="card-table"
                                    columns={columns}
                                    dataSource={props.list_beneficiary_documents.items.map(
                                        (doc) => ({
                                            key: doc.beneficiary_documents_id,
                                            ...doc,
                                        }),
                                    )}
                                    rowKey="beneficiary_documents_id"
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
                            </BorderedContainer>
                        </Space>
                    </Col>
                </Row>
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
