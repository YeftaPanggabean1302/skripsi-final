import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    DraftPKSStatus,
    TDataDraftPKS,
    TPropsDraftPKS,
} from "@/Modules/DraftPKS";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { message, TableColumnsType, Tag, Typography } from "antd";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import React, { useState } from "react";

const DraftPKS = (props: TPropsDraftPKS): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, draft_pks_status_options } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order"),
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
        status: queryParams.get("status") || "",
    });

    const handleOnSelectRow = (record: TDataDraftPKS) => {
        Inertia.visit(`${Route.DraftPKS}/${record.id}`);
    };

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
            onSuccess: (res: any) => {
                if (res.props.error) {
                    message.error(res.props.error?.errors.search);
                }
            },
        });
    }, [filters]);

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataDraftPKS>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }

        setFilters({
            ...filters,
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const getStatusPKSColor = (status: string) => {
        switch (status) {
            case DraftPKSStatus.LEGAL_REVIEW_REQUEST:
                return "green";
            default:
                return undefined;
        }
    };

    const columns: TableColumnsType<TDataDraftPKS> = React.useMemo(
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
                render: (_, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#01058A",
                        }}
                    >
                        {record?.attachment_sheet?.upload_file || "-"}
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

    const handleFilterByStatus = (status: string) => {
        return setFilters({ ...filters, page: "1", status });
    };

    return (
        <Main
            title="Daftar Draft Perjanjian Kerjasama (PKS)"
            breadcrumbs={[
                {
                    label: "Daftar Draft Perjanjian Kerjasama (PKS)",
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
                    optionsFilter: draft_pks_status_options,
                    onChangeFilter: handleFilterByStatus,
                    createDataLink: Route.CreateDraftPKS,
                    createDataText: "Tambah Draft PKS",
                }}
                onSelectRow={handleOnSelectRow}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default DraftPKS;
