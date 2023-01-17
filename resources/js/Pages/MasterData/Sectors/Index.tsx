import React from "react";
import { TableColumnsType, Tag } from "antd";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import { TPropsSectors, TDataSector, TableColumn } from "@/Modules/Sectors";
import { checkPermission, toCurrency } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import { Permission } from "@/Enums/Permission";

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
                            return toCurrency(record.budget_amount);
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

    const isHasPermissionCreateSector = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahSektor,
    );

    return (
        <Main title="Sektor">
            <MainContent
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
                    filters={{
                        handleSearch,
                    }}
                    handleTableChange={implementFilterTable}
                    actions={{
                        filterText: "Tahun",
                        optionsFilter: year_options,
                        onChangeFilter: handleFilterByYear,
                        ...(isHasPermissionCreateSector && {
                            createDataLink: Route.CreateSector,
                            createDataText: "Tambah Sektor",
                        }),
                    }}
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
