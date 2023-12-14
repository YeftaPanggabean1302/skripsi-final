/* eslint-disable @typescript-eslint/naming-convention */
import MainContent from "@/Components/Container/MainContent";
import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { statusPKSColors, TDataPKS, TPropsPKS } from "@/Modules/PKS";
import { useTableFilter } from "@/Utils/hooks";
import { TableColumnsType, Tag, Typography } from "antd";

import React from "react";

const PKS = (props: TPropsPKS): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, pks_status_options } = props;

    const { setQueryParams, implementFilterTable } = useTableFilter<TDataPKS>();

    const columns: TableColumnsType<TDataPKS> = React.useMemo(
        () => [
            {
                title: "Nomor PKS",
                key: "pks_number",
                dataIndex: "pks_number",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text>
                        {record.pks_number || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Judul Proposal",
                key: "proposal_title",
                dataIndex: "proposal_title",
                sorter: true,
            },
            {
                title: "Penerima Bantuan",
                key: "beneficiary_company_name",
                dataIndex: "beneficiary_company_name",
                sorter: true,
            },
            {
                title: "Lampiran PKS",
                key: "attachment_sheet",
                dataIndex: "attachment_sheet",
                sorter: false,
                render: (_, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#007AA9",
                        }}
                    >
                        {record?.attachment_final
                            ? record?.attachment_final?.upload_file
                            : record?.attachment_sheet?.upload_file}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                key: "status",
                dataIndex: "status",
                sorter: true,
                render: (_, record) => (
                    <Tag color={statusPKSColors[record.status]}>
                        {record.status}
                    </Tag>
                ),
            },
        ],
        [],
    );

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByStatus = (status: string) => {
        return setQueryParams({ page: "1", status });
    };

    return (
        <Main title="Perjanjian Kerja Sama (PKS)">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar Perjanjian Kerja Sama (PKS)",
                        href: Route.PKS,
                    },
                ]}
            >
                <DataTable
                    loading={false}
                    columns={columns}
                    data={data}
                    enableRowSelection={false}
                    filters={{
                        handleSearch,
                    }}
                    actions={{
                        filterText: "Filter By Status",
                        optionsFilter: pks_status_options,
                        onChangeFilter: handleFilterByStatus,
                    }}
                    handleTableChange={implementFilterTable}
                />
            </MainContent>
        </Main>
    );
};

export default PKS;
