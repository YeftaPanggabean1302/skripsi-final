import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import DraftPKSCard from "@/Components/Detail/DraftPKS/DraftPKSCard";
import DraftPKSHeader from "@/Components/Detail/DraftPKS/DraftPKSHeader";

import SelectInput from "@/Components/Form/Inputs/SelectInput";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    IPaginateResponse,
    LogActivity,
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

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsDraftPKS = {
    data: TDataDetailDraftPKS;
    list_beneficiary_documents: IPaginateResponse<DraftPKSProposal>;
    beneficiary_company_name?: string;
    beneficiary_id?: string;
    logs: LogActivity[];
    attachmentLogs: TLogAttachment[];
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
                            color: "#01058A",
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
        <Main
            title="Daftar Draft Perjanjian Kerjasama (PKS)"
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
                <Row gutter={[16, 24]} style={{ marginTop: "1rem" }}>
                    <Col span={18}>
                        <DraftPKSHeader pks={data} permissions={[]} />

                        <DraftPKSCard pks={data} />

                        <BoxContainer
                            title={
                                <Row justify="space-between" align="middle">
                                    <Col>
                                        <Typography.Title
                                            level={5}
                                            style={{ marginBottom: 0 }}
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
                                        attachment: doc.attachment.upload_file,
                                        attachmentUrl:
                                            doc.attachment.upload_file_url,
                                    }),
                                )}
                                onRow={(record) => {
                                    return {
                                        onClick: () =>
                                            window.open(record.attachmentUrl),
                                    };
                                }}
                                onChange={handleTableChange}
                                pagination={{
                                    current:
                                        props.list_beneficiary_documents.meta
                                            .page,
                                    pageSize:
                                        props.list_beneficiary_documents.meta
                                            .perPage,
                                    total: props.list_beneficiary_documents.meta
                                        .total,
                                    pageSizeOptions: [
                                        props.list_beneficiary_documents.meta
                                            .perPage,
                                    ],
                                    showSizeChanger: true,
                                }}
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
                                }}
                                headStyle={{
                                    borderBottom: "1.5px solid #dadada",
                                }}
                                title="Workflow / Log Feedback Draft PKS"
                            >
                                <SelectInput
                                    placeholder="Filter"
                                    label=""
                                    error=""
                                    labelCol={{ xs: 24 }}
                                    options={dummyFilter}
                                />

                                <LogActivityList logs={props.logs} />
                            </Card>
                            <Card
                                style={{
                                    border: "0px",
                                    minHeight: "21rem",
                                }}
                                headStyle={{
                                    borderBottom: "1.5px solid #dadada",
                                }}
                                title="Log History File Draft PKS"
                            >
                                <LoghistoryFile logs={props.attachmentLogs} />
                            </Card>
                        </div>
                    </Col>
                </Row>
            </Container>
        </Main>
    );
};

export default DetailDraftPKS;
