import React, { useState } from "react";
import { TableColumnsType, Tag, Typography } from "antd";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";

import {
    TDataLegalReview,
    TPropsLegalReview,
    TableColumn,
    statusLegalReviewColors,
} from "@/Modules/LegalReview/index";
import { Route } from "@/Enums/Route";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import MainContent from "@/Components/Container/MainContent";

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
            TableColumn.map((el) => {
                switch (el.key) {
                    case "status":
                        return {
                            ...el,
                            render: (p, record) => {
                                return (
                                    <Tag
                                        color={
                                            statusLegalReviewColors[
                                                record.status
                                            ]
                                        }
                                    >
                                        {record.status}
                                    </Tag>
                                );
                            },
                        };
                    case "attachments_sheet_upload_file":
                        return {
                            ...el,
                            render: (p, record) => {
                                return (
                                    <Typography.Text
                                        italic
                                        style={{
                                            color: "#007AA9",
                                        }}
                                    >
                                        {record.attachments_final_upload_file
                                            ?.upload_file ??
                                            record.attachments_sheet_upload_file
                                                ?.upload_file}
                                    </Typography.Text>
                                );
                            },
                        };
                    default:
                        return el;
                }
            }),
        [],
    );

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
        <Main title="Legal Review">
            <MainContent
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
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
