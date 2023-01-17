import React from "react";
import { Row, Descriptions, Space, Button, Col, Modal } from "antd";
import ExclamationCircleFilled from "@ant-design/icons/ExclamationCircleFilled";
import { Link } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";

import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TPropsSector } from "@/Modules/Sectors";
import { checkPermission, toCurrency } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import { Permission } from "@/Enums/Permission";

const ShowPage = ({ data, user }: TPropsSector): JSX.Element => {
    const isUsed = data.inUsed;

    const deleteHandler = () => {
        if (isUsed) {
            Modal.error({
                title: "Maaf data tidak dapat dihapus karena digunakan pada proses lainnya.",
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
                    Inertia.delete(`${EndpointRoute.DeleteSector}/${data.id}`);
                },
            });
        }
    };

    const isHasPermissionEditSector = checkPermission(
        user.info.role.permissions,
        Permission.editSektor,
    );
    const isHasPermissionDeleteSector = checkPermission(
        user.info.role.permissions,
        Permission.hapusSektor,
    );

    return (
        <Main title="Detail Sektor">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Sektor", href: Route.Sectors },
                    {
                        label: "Detail Sektor",
                        href: `${Route.Sectors}/${data.id}`,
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
                        {isHasPermissionEditSector && (
                            <Button type="ghost">
                                <Link href={`${Route.UpdateSector}/${data.id}`}>
                                    Edit
                                </Link>
                            </Button>
                        )}
                        {isHasPermissionDeleteSector && (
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
                            <Descriptions.Item label="Nama Status">
                                {data.name}
                            </Descriptions.Item>
                            <Descriptions.Item label="Tahun">
                                {data.year}
                            </Descriptions.Item>
                            <Descriptions.Item label="Anggaran">
                                {toCurrency(data.budget_amount)}
                            </Descriptions.Item>
                            <Descriptions.Item label="Status">
                                {data.is_active ? "Aktif" : "Tidak Aktif"}
                            </Descriptions.Item>
                            <Descriptions.Item label="Keterangan">
                                {data.description}
                            </Descriptions.Item>
                        </Descriptions>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
};

export default ShowPage;
