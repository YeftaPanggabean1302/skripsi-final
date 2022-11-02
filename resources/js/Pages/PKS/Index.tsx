import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { PKSStatus, TDataPKS, TPropsPKS } from "@/Modules/PKS";
import { useTableFilter } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";

import React from "react";

const PKS = (props: TPropsPKS): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, pks_status_options } = props;

    const { setQueryParams, implementFilterTable } = useTableFilter<TDataPKS>();

    const handleOnSelectRow = (record: TDataPKS) => {
        Inertia.visit(`${Route.PKS}/${record.id}`);
    };

    const getStatusPKSColor = (status: string) => {
        switch (status) {
            case PKSStatus.ProcessUpdatePKS:
            case PKSStatus.DraftPKS:
                return "red";
            case PKSStatus.DonePKS:
            case PKSStatus.ApprovalPKS:
            case PKSStatus.UploadFinalPKS:
            case PKSStatus.UploadVerbalSheetPKS:
            case PKSStatus.ApprovedPKS:
                return "green";
            case PKSStatus.FeedbackPKS:
                return "yellow";
            default:
                return undefined;
        }
    };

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
                            color: "#01058A",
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
                    <Tag color={getStatusPKSColor(record.status)}>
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
        <Main
            title="Daftar Perjanjian Kerjasama (PKS)"
            breadcrumbs={[
                { label: "PKS", href: null },
                { label: "Daftar Perjanjan Kerjasama (PKS)", href: Route.PKS },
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
                onSelectRow={handleOnSelectRow}
                handleTableChange={implementFilterTable}
            />
        </Main>
    );
};

export default PKS;
