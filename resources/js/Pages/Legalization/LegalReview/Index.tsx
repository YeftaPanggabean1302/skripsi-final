import React, { useState } from "react";
import { TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";

import {
    TDataLegalReview,
    TPropsLegalReview,
    TableColumn,
} from "@/Modules/LegalReview/index";
import { Route } from "@/Enums/Route";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsLegalReview): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, status_options } = props;
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataLegalReview>();

    const { permissions } = props.user.info.role;

    const [isAuthorized] = useState(
        checkPermission(permissions, Permission.tambahLegalReview),
    );

    const columns: TableColumnsType<TDataLegalReview> = React.useMemo(
        () =>
            TableColumn.map((el) =>
                el.key !== "status"
                    ? el
                    : {
                          ...el,
                          render: (p, record) => {
                              return <Tag>{record.status}</Tag>;
                          },
                      },
            ),
        [],
    );

    const handleOnSelectRow = (record: TDataLegalReview) => {
        Inertia.visit(`${Route.LegalReview}/${record.id}`);
    };

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleStatusFilter = (text: string) => {
        return setQueryParams({
            page: "1",
            status: text,
        });
    };

    return (
        <Main
            title="Legal Review"
            breadcrumbs={[
                { label: "Legal Review", href: null },
                { label: "Daftar Legal Review", href: Route.LegalReview },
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
                    optionsFilter: status_options,
                    onChangeFilter: handleStatusFilter,
                    createDataLink: isAuthorized && Route.LegalReviewCreate,
                    createDataText: isAuthorized && "Tambah Legal Review",
                }}
                handleTableChange={implementFilterTable}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
