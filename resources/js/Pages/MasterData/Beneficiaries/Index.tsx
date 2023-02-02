import { TableColumnsType, Typography } from "antd";
import React from "react";
import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import { TDataBeneficiary, TPropsBeneficieries } from "@/Modules/Beneficiary";
import MainContent from "@/Components/Container/MainContent";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const BeneficieriesPage = ({
    data,
    company_name_options,
    user,
}: TPropsBeneficieries): JSX.Element => {
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataBeneficiary>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByCompanyName = (name: string) => {
        return setQueryParams({ page: "1", company_name: name });
    };

    const columns: TableColumnsType<TDataBeneficiary> = React.useMemo(
        () => [
            {
                title: "Nama Penerima Bantuan",
                dataIndex: "company_name",
                key: "company_name",
                sorter: true,
            },
            {
                title: "Alamat",
                dataIndex: "address",
                key: "address",
                sorter: true,
            },
            {
                title: "PIC 1",
                key: "pic_1",
                render: (value, record) => (
                    <>
                        <Typography.Text>{record.pic_name1}</Typography.Text>
                        <br />
                        <Typography.Text type="secondary">
                            {record.position1}
                        </Typography.Text>
                    </>
                ),
            },
            {
                title: "PIC 2",
                dataIndex: "pic_2",
                key: "pic_2",
                render: (value, record) => (
                    <>
                        <Typography.Text>{record.pic_name2}</Typography.Text>
                        <br />
                        <Typography.Text type="secondary">
                            {record.position2}
                        </Typography.Text>
                    </>
                ),
            },
        ],
        [],
    );

    const isHasPermissionCreateBeneficiary = checkPermission(
        user.info.role.permissions,
        Permission.tambahPenerimaBantuan,
    );
    return (
        <Main title="Penerima Bantuan">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    {
                        label: "Daftar Penerima Bantuan",
                        href: Route.Beneficiary,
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
                        filterText: "Filter: Nama Perusahaan",
                        optionsFilter: company_name_options,
                        onChangeFilter: handleFilterByCompanyName,
                        ...(isHasPermissionCreateBeneficiary && {
                            createDataLink: Route.CreateBeneficiary,
                            createDataText: "Tambah Penerima Bantuan",
                        }),
                    }}
                />
            </MainContent>
        </Main>
    );
};

export default BeneficieriesPage;
