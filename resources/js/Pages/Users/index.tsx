import React, { useState } from "react";
import { TableColumnsType, Typography, Space, message } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "@/Layouts/Main";
import { TDataUser } from "@/Modules/User";
import { useTableFilter } from "@/Utils/hooks";
import { IPaginateResponse, TSelectOption } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Link } from "@inertiajs/inertia-react";
import DataTable from "@/Components/DataTable/DataTable";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import MainContent from "@/Components/Container/MainContent";

type TDataUserTable = TDataUser & {
    role_id: number;
    is_active: boolean;
};

type TPropsUser = {
    data: IPaginateResponse<TDataUserTable>;
    role_options: TSelectOption[];
    id: string;
    isUpdate: boolean;
    user: {
        info: TDataUser;
    };
};

const IndexPage = (propsUser: TPropsUser): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, role_options, user } = propsUser;
    const { permissions } = user.info.role;

    const isHasPermissionCreate = checkPermission(
        permissions,
        Permission.tambahUser,
    );

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataUser>();

    const [loading, setLoading] = useState(false);

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByRole = (id: string) => {
        return setQueryParams({ page: "1", role_id: id });
    };

    const syncDataHandler = () => {
        setLoading(true);
        return Inertia.post(
            EndpointRoute.SyncUsers,
            {},
            {
                onError: (err) => message.error("Sync data failed"),
                onFinish: () => setLoading(false),
            },
        );
    };

    const columns: TableColumnsType<TDataUserTable> = React.useMemo(
        () => [
            {
                title: "Nama",
                key: "name",
                sorter: true,
                render: (_, record) => (
                    <Space direction="vertical" size={0}>
                        <Link
                            href={`${Route.User}/${record.id}`}
                            style={{ fontSize: "14px" }}
                        >
                            {record.name}
                        </Link>
                        <Typography.Text
                            style={{ color: "gray", fontSize: "12px" }}
                        >
                            {record.username}
                        </Typography.Text>
                    </Space>
                ),
            },
            {
                title: "Email",
                dataIndex: "email",
                key: "email",
                sorter: true,
            },
            {
                title: "Nomor Whatsapp",
                dataIndex: "whatsapp_number",
                key: "whatsapp_number",
                sorter: true,
            },
            {
                title: "Divisi",
                dataIndex: "division",
                key: "division",
                sorter: true,
            },
            {
                title: "Peran",
                dataIndex: "role_id",
                key: "role_id",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text style={{ color: "gray" }}>
                        {
                            role_options.find(
                                (role) =>
                                    role.value ===
                                    parseInt(record.role_id.toString()),
                            )?.label
                        }
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                dataIndex: "is_active",
                key: "is_active",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text style={{ color: "gray" }}>
                        {record.is_active ? "Aktif" : "Tidak Aktif"}
                    </Typography.Text>
                ),
            },
        ],
        [],
    );

    return (
        <Main title="Daftar Pengguna">
            <MainContent
                breadcrumbs={[
                    { label: "Data Pengguna", href: null },
                    { label: "Daftar Pengguna", href: Route.User },
                ]}
            >
                <DataTable
                    loading={loading}
                    columns={columns}
                    data={data}
                    enableRowSelection={false}
                    filters={{
                        handleSearch,
                    }}
                    handleTableChange={implementFilterTable}
                    actions={{
                        filterText: "Peran",
                        optionsFilter: role_options,
                        createDataLink:
                            isHasPermissionCreate && Route.CreateUser,
                        onChangeFilter: handleFilterByRole,
                        sync: isHasPermissionCreate,
                        syncHandler: syncDataHandler,
                        createDataText: "Tambah Pengguna",
                    }}
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
