import React from "react";
import { TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "../../../Components/DataTable/DataTable";
import { TPropsSectors, TDataSector, TableColumn } from "@/Modules/Sectors";
import { MoneyFormatter } from "@/Utils/utils";

const IndexPage = (props: TPropsSectors): JSX.Element => {
    const { data, year_options } = props;
    const { setQueryParams, implementFilterTable } = useTableFilter();

    const columns: TableColumnsType<TDataSector> = React.useMemo(
        () =>
            TableColumn.map((el) => {
                if (el.key === "budget_amount") {
                    return {
                        ...el,
                        render: (p, record) => {
                            return MoneyFormatter.format(record.budget_amount);
                        },
                    };
                }

                if (el.key === "is_active") {
                    return {
                        ...el,
                        render: (p, record) => {
                            return (
                                <Tag color={record.is_active ? `green` : `red`}>
                                    {record.is_active ? "Aktif" : "Tidak Aktif"}
                                </Tag>
                            );
                        },
                    };
                }

                return el;
            }),
        [],
    );

    const handleFilterByYear = (year: string) => {
        return setQueryParams({ page: "1", per_page: "10", year });
    };

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", per_page: "10", search: text });
    };

    const handleOnSelectRow = (record: TDataSector) => {
        Inertia.visit(`${Route.Sectors}/${record.id}`);
    };

    return (
        <Main
            title="Sektor"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Daftar Sektor", href: Route.Sectors },
            ]}
        >
            <DataTable
                loading={false}
                columns={columns}
                data={data}
                enableRowSelection={false}
                onSelectRow={handleOnSelectRow}
                filters={{
                    handleSearch,
                }}
                handleTableChange={implementFilterTable}
                actions={{
                    filterText: "Tahun",
                    optionsFilter: year_options,
                    onChangeFilter: handleFilterByYear,
                    createDataLink: Route.CreateSector,
                    createDataText: "Tambah Sektor",
                }}
            />
        </Main>
    );
};

export default IndexPage;
