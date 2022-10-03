import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import DraftPKSCard from "@/Components/Detail/DraftPKS/DraftPKSCard";
import DraftPKSHeader from "@/Components/Detail/DraftPKS/DraftPKSHeader";

import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { IPaginateResponse } from "@/Modules/Common";
import { DraftPKSProposal, TDataDetailDraftPKS } from "@/Modules/DraftPKS";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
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
                                    }),
                                )}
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
                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Workflow / Log Feedback Memo"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <Row gutter={5}>
                                <Col span={7}>
                                    <Typography.Text
                                        style={{ color: "#01048A" }}
                                    >
                                        Anda
                                    </Typography.Text>
                                </Col>
                                <Col span={10}>
                                    <Typography.Text type="secondary">
                                        Menambahkan Proposal
                                    </Typography.Text>
                                </Col>
                                <Col span={7}>
                                    <Typography.Text type="secondary">
                                        13 April 2022
                                    </Typography.Text>
                                </Col>
                            </Row>
                        </Card>

                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Log History File Memo"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <Row gutter={5}>
                                <Col span={7}>
                                    <Typography.Text
                                        style={{ color: "#01048A" }}
                                    >
                                        Anda
                                    </Typography.Text>
                                </Col>
                                <Col span={10}>
                                    <Typography.Text type="secondary">
                                        Menambahkan Proposal
                                    </Typography.Text>
                                </Col>
                                <Col span={7}>
                                    <Typography.Text type="secondary">
                                        13 April 2022
                                    </Typography.Text>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </Main>
    );
};

export default DetailDraftPKS;
