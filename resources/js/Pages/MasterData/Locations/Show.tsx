import React from "react";
import { Row, Descriptions, Typography, Space, Button, Col, Modal } from "antd";
import ExclamationCircleFilled from "@ant-design/icons/ExclamationCircleFilled";
import { Link } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";

import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TPropsLocation } from "@/Modules/Locations";
import MainContent from "@/Components/Container/MainContent";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const ShowPage = ({ data, user }: TPropsLocation): JSX.Element => {
    const isUsed = data.inUsed;

    const deleteHandler = () => {
        if (isUsed) {
            Modal.error({
                title: "Maaf data tidak dapat dihapus karena digunakan pada process lainnya.",
            });
        } else {
            Modal.confirm({
                title: "Anda yakin akan menghapus data ini?",
                icon: <ExclamationCircleFilled />,
                okText: "Yes",
                okType: "primary",
                cancelText: "No",
                centered: true,
                onOk() {
                    Inertia.delete(
                        `${EndpointRoute.DeleteLocation}/${data.id}`,
                    );
                },
            });
        }
    };

    const isHasPermissionEditLocation = checkPermission(
        user.info.role.permissions,
        Permission.editWilayah,
    );
    const isHasPermissionDeleteLocation = checkPermission(
        user.info.role.permissions,
        Permission.hapusWilayah,
    );

    return (
        <Main title="Detail Wilayah">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Wilayah", href: Route.Locations },
                    {
                        label: "Detail Wilayah",
                        href: `${Route.Locations}/${data.id}`,
                    },
                ]}
            >
                <Row
                    justify="space-between"
                    style={{
                        width: "100%",
                    }}
                >
                    <Typography.Title
                        level={2}
                        style={{
                            color: "#007AA9",
                        }}
                    >
                        {/* {data.village} */}
                    </Typography.Title>
                    <Space direction="horizontal" size={10}>
                        {isHasPermissionEditLocation && (
                            <Button type="ghost">
                                <Link
                                    href={`${Route.UpdateLocation}/${data.id}`}
                                >
                                    Edit
                                </Link>
                            </Button>
                        )}
                        {isHasPermissionDeleteLocation && (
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
                            labelStyle={{ color: "#919EAB", width: 200 }}
                            bordered
                        >
                            <Descriptions.Item label="ID">
                                {data.id}
                            </Descriptions.Item>
                            <Descriptions.Item label="Desa">
                                {data.village}
                            </Descriptions.Item>
                            <Descriptions.Item label="Kecamatan">
                                {data.district}
                            </Descriptions.Item>
                            <Descriptions.Item label="Kota">
                                {data.city}
                            </Descriptions.Item>
                            <Descriptions.Item label="Provinsi">
                                {data.province}
                            </Descriptions.Item>
                            <Descriptions.Item label="Region">
                                {data.region}
                            </Descriptions.Item>
                            <Descriptions.Item label="Kode pos">
                                {data.postal_code}
                            </Descriptions.Item>
                            <Descriptions.Item label="Tanggal dibuat">
                                {data.created_at}
                            </Descriptions.Item>
                            <Descriptions.Item label="Dibuat oleh">
                                {data.created_by}
                            </Descriptions.Item>
                            <Descriptions.Item label="Tanggal diperbarui">
                                {data.updated_at}
                            </Descriptions.Item>
                            <Descriptions.Item label="Diperbarui oleh">
                                {data.updated_by}
                            </Descriptions.Item>
                            <Descriptions.Item label="Tanggal dihapus">
                                {data.deleted_at}
                            </Descriptions.Item>
                            <Descriptions.Item label="Dihapus oleh">
                                {data.deleted_by}
                            </Descriptions.Item>
                        </Descriptions>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
};

export default ShowPage;
