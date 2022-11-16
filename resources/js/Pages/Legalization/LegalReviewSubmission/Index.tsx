import React, { useState } from "react";
import { TableColumnsType, Tag, Typography } from "antd";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";

import {
    TDataLegalReviewSubmission,
    TPropsLegalReviewSubmission,
    TableColumn,
    ELegalReviewSubmissionStatus,
} from "@/Modules/LegalReviewSubmission/index";
import { Route } from "@/Enums/Route";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsLegalReviewSubmission): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, status_options } = props;
    const { permissions } = props.user.info.role;

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataLegalReviewSubmission>();

    const [isAuthorized] = useState(
        checkPermission(permissions, Permission.tambahPengajuanLegalReview),
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case ELegalReviewSubmissionStatus.DRAFT:
                return "red";
            case ELegalReviewSubmissionStatus.APPROVED_LEGAL_REVIEW_REQUEST:
            case ELegalReviewSubmissionStatus.CREATED_LEGAL_REVIEW:
            case ELegalReviewSubmissionStatus.UPLOAD_LEGAL_REVIEW_REQUEST:
                return "green";
            case ELegalReviewSubmissionStatus.FEEDBACK_LEGAL_REVIEW_REQUEST:
                return "yellow";
            default:
                return "blue";
        }
    };

    const columns: TableColumnsType<TDataLegalReviewSubmission> = React.useMemo(
        () =>
            TableColumn.map((el) => {
                switch (el.key) {
                    case "status":
                        return {
                            ...el,
                            render: (p, record) => {
                                return <Tag color={getStatusColor(record.status)}>{record.status}</Tag>;
                            },
                        };
                    case "attachment_sheet":
                        return {
                            ...el,
                            render: (p, record) => {
                                return (
                                    <Typography.Text
                                        italic
                                        style={{
                                            color: "#01058A",
                                        }}
                                    >
                                        {record.attachment_final?.upload_file ??
                                            record.attachment_sheet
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
        <Main
            title="Pengajuan Legal Review"
            breadcrumbs={[
                { label: "Legal Review", href: null },
                {
                    label: "Daftar Pengajuan Legal Review",
                    href: Route.LegalReviewSubmission,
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
                actions={{
                    filterText: "Filter By Status",
                    optionsFilter: status_options,
                    onChangeFilter: handleStatusFilter,
                    createDataLink:
                        isAuthorized && Route.LegalReviewSubmissionCreate,
                    createDataText:
                        isAuthorized && "Tambah Pengajuan Legal Review",
                }}
                handleTableChange={implementFilterTable}
            />
        </Main>
    );
};

export default IndexPage;
