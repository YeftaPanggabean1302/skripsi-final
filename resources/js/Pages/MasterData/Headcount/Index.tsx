import React from "react";
import { TableColumnsType } from "antd";
import { Inertia } from "@inertiajs/inertia";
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
                            return MoneyFormatter.format(record.budget);
                        },
                    };
                }

                if (el.key === "status") {
                    return {
                        ...el,
                        render: (p, record) => {
                            return +record.year === new Date().getFullYear()
                                ? "Active"
                                : "Expired";
                        },
                    };
                }

                return el;
            }),
        [],
    );

    const handleOnSelectRow = (record: TDataHeadcountDisplay) => {
        Inertia.visit(`${Route.Headcounts}/${record.id}`);
    };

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
                onSelectRow={handleOnSelectRow}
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
