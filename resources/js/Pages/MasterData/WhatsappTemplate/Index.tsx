import React from "react";
import { TableColumnsType, Tag } from "antd";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import { TableColumn } from "@/Modules/WhatsappTemplate";
import {
    TDataWhatsappTemplate,
    TPropsWhatsappTemplates,
} from "@/Modules/WhatsappTemplate";
import MainContent from "@/Components/Container/MainContent";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsWhatsappTemplates): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataWhatsappTemplate>();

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

    const columns: TableColumnsType<TDataWhatsappTemplate> = React.useMemo(
        () =>
            TableColumn.map((el) => {
                if (el.key === "status") {
                    return {
                        ...el,
                        render: (p, record) => {
                            return (
                                <Tag color={record.is_active ? "green" : "red"}>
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

    const isHasPermissionCreateWhatsappTemplate = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahWhatsappTemplate,
    );

    return (
        <Main title="Whatsapp Template">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    {
                        label: "Daftar Whatsapp Template",
                        href: Route.WhatsappTemplate,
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
                    handleTableChange={implementFilterTable}
                    actions={{
                        filterText: "Status",
                        optionsFilter: statusFilterOptions,
                        onChangeFilter: handleFilterByStatus,
                        ...(isHasPermissionCreateWhatsappTemplate && {
                            createDataText: "Tambah Whatsapp Template",
                            createDataLink: Route.CreateWhatsappTemplate,
                        }),
                    }}
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
