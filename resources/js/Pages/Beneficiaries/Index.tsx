import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Typography } from "antd";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import React, { useState } from "react";

import DataTable from "../../Components/DataTable/DataTable";
import { Route } from "../../Enums/Route";
import { Main } from "../../Layouts/Main";
import { useDidUpdateEffect } from "../../Utils/hooks";

import { TDataBeneficiary, TPropsBeneficieries } from "@/Modules/Beneficiary";
import { TDataSupportDocument } from "../../Modules/SupportDocument/index";

const BeneficieriesPage = ({ data }: TPropsBeneficieries): JSX.Element => {
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        sorter: SorterResult<TDataSupportDocument>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const columns: TableColumnsType<TDataBeneficiary> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                render: (value, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            {
                title: "Nama Perusahaan",
                dataIndex: "company",
                key: "company",
                sorter: true,
            },
            {
                title: "PIC 1",
                key: "pic_1",
                render: (value, record) => (
                    <>
                        <Typography.Text>{record.pic_name1}</Typography.Text>
                        <Typography.Text>{record.position1}</Typography.Text>
                    </>
                ),
            },
            {
                title: "PIC 2",
                dataIndex: "pic_2",
                key: "pic_2",
                render: (value, record) => (
                    <>
                        <Typography.Text>{record.pic_name2}</Typography.Text>
                        <Typography.Text>{record.position2}</Typography.Text>
                    </>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataBeneficiary) => {
        Inertia.visit(`${Route.Beneficiary}/${record.id}`);
    };

    return (
        <Main
            title="Penerima Bantuan"
            breadcrumbs={[
                { label: "Penerima Bantuan", href: Route.Beneficiary },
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
                onSelectRow={handleOnSelectRow}
                actions={{
                    createDataLink: Route.CreateBeneficiary,
                    createDataText: "Tambah Penerima Bantuan",
                    hideFilter: true,
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default BeneficieriesPage;
