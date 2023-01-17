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
import { checkPermission, toCurrency } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsHeadcounts): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataHeadcountDisplay>();

    const statusFilterOptions = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Aktif",
                value: "true",
            },
            {
                label: "Tidak Aktif",
                value: "false",
            },
        ];
    }, []);

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByStatus = (id: string) => {
        return setQueryParams({
            page: "1",
            status: id,
        });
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

    const isHasPermissionCreateHeadcount = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahHeadcount,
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
                        filterText: "Status",
                        optionsFilter: statusFilterOptions,
                        onChangeFilter: handleFilterByStatus,
                        ...(isHasPermissionCreateHeadcount && {
                            createDataLink: Route.CreateHeadcount,
                            createDataText: "Tambah Headcount",
                        }),
                    }}
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
