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
import { MoneyFormatter } from "@/Utils/utils";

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
                            return `Rp${MoneyFormatter.format(
                                record.budget as number,
                            )}`;
                        },
                    };
                }

                if (el.key === "status") {
                    return {
                        ...el,
                        render: (p, record) => {
                            const isActive = +record.year === new Date().getFullYear()
                                ? "Active"
                                : "Expired";

                            return (
                                <Tag color={isActive ? "green" : "red"}>
                                    {isActive ? "Active" : "Expired"}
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
        <Main
            title="Headcount"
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
        </Main>
    );
};

export default IndexPage;
