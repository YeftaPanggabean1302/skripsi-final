import React from "react";
import { TableColumnsType, Tag } from "antd";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    TPropsHeadcounts,
    TDataHeadcountDisplay,
    TableColumn,
} from "@/Modules/Headcount";
import { toCurrency } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";

const IndexPage = (props: TPropsHeadcounts): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataHeadcountDisplay>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const columns: TableColumnsType<TDataHeadcountDisplay> = React.useMemo(
        () =>
            TableColumn.map((el) => {
                if (el.key === "budget") {
                    return {
                        ...el,
                        render: (p, record) => {
                            return toCurrency(record.budget);
                        },
                    };
                }

                if (el.key === "status") {
                    return {
                        ...el,
                        render: (p, record) => {
                            const isActive =
                                +record.year === new Date().getFullYear();

                            return (
                                <Tag color={isActive ? "green" : "red"}>
                                    {isActive ? "Aktif" : "Tidak Aktif"}
                                </Tag>
                            );
                        },
                    };
                }

                return el;
            }),
        [],
    );

    return (
        <Main title="Headcount">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Headcount", href: Route.Headcounts },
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
                        createDataLink: Route.CreateHeadcount,
                        createDataText: "Tambah Headcount",
                        hideFilter: true,
                    }}
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
