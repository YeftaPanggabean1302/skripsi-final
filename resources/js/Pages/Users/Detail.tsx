import React from "react";
import { Row, Descriptions, Space, Button, Col, Modal, message } from "antd";
import { Main } from "@/Layouts/Main";
import { EndpointRoute, Route } from "@/Enums/Route";
import { TDataUser } from "@/Modules/User";
import { Link } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Permission } from "@/Enums/Permission";
import { checkPermission } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";

type TDataUserDetail = TDataUser & {
    role_id: number;
    is_active: boolean;
};

type TPropsUser = {
    data: TDataUserDetail;
    id: string;
    isUpdate: boolean;
    user: {
        info: TDataUser;
    };
};

const DetailPage = (props: TPropsUser): JSX.Element => {
    const { data, user } = props;
    const { permissions } = user.info.role;

    const isHasPermissionCreate = checkPermission(
        permissions,
        Permission.tambahUser,
    );
    const isHasPermissionUpdate = checkPermission(
        permissions,
        Permission.editUser,
    );
    const isHasPermissionDelete = checkPermission(
        permissions,
        Permission.hapusUser,
    );

    const syncHandler = () => {
        return Inertia.post(
            `${EndpointRoute.SyncSingleUser}/${data.id}`,
            {},
            {
                onError: (err) => message.error("Sync data failed"),
            },
        );
    };

    const deleteHandler = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`${EndpointRoute.DeleteUser}/${data.id}`);
            },
        });
    };

    return (
        <Main title="Detail Pengguna">
            <MainContent
                breadcrumbs={[
                    { label: "Data Pengguna", href: null },
                    { label: "Daftar Pengguna", href: `${Route.User}` },
                    {
                        label: "Detail Pengguna",
                        href: `${Route.User}/${data.id}`,
                    },
                ]}
            >
                <Row
                    justify="end"
                    style={{
                        width: "100%",
                    }}
                >
                    <Space direction="horizontal" size={10}>
                        {isHasPermissionCreate && (
                            <Button
                                onClick={syncHandler}
                                type="primary"
                                style={{
                                    backgroundColor: "#1890FF",
                                }}
                            >
                                <img
                                    src="/images/sync-icon.svg"
                                    alt="sync"
                                    style={{ marginRight: "12px" }}
                                />
                                Sync
                            </Button>
                        )}

                        {isHasPermissionUpdate && (
                            <Button type="ghost">
                                <Link href={`${Route.UpdateUser}/${data.id}`}>
                                    Edit
                                </Link>
                            </Button>
                        )}

                        {isHasPermissionDelete && (
                            <Button
                                danger
                                onClick={deleteHandler}
                                type="primary"
                            >
                                Hapus
                            </Button>
                        )}
                    </Space>
                </Row>
                <Row className="detail-card">
                    <Col span={24}>
                        <Descriptions
                            title=""
                            column={{
                                xxl: 1,
                                xl: 1,
                                lg: 1,
                                md: 1,
                                sm: 1,
                                xs: 1,
                            }}
                            colon={false}
                            labelStyle={{ color: "#919EAB", width: 150 }}
                            bordered
                        >
                            <Descriptions.Item label="ID">
                                {data.id}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nama">
                                {data.name}
                            </Descriptions.Item>
                            <Descriptions.Item label="Divisi">
                                {data.division}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nomor Telepon">
                                {data.phone_numbers}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nomor Whatsapp">
                                {data.whatsapp_number}
                            </Descriptions.Item>
                            <Descriptions.Item label="Peran">
                                {data.role?.name}
                            </Descriptions.Item>
                            <Descriptions.Item label="Username">
                                {data.username}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email">
                                {data.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                {data.is_active ? "Aktif" : "Tidak Aktif"}
                            </Descriptions.Item>
                        </Descriptions>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
};

export default DetailPage;
