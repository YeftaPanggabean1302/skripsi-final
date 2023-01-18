import React from "react";
import {
    Row,
    Descriptions,
    Typography,
    Space,
    Button,
    Col,
    Modal,
    Card,
    Tag,
} from "antd";
import ExclamationCircleFilled from "@ant-design/icons/ExclamationCircleFilled";
import { Link } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import { TPropsHeadcount } from "@/Modules/Headcount";
import { checkPermission, toCurrency } from "@/Utils/utils";
import { EndpointRoute, Route } from "@/Enums/Route";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import LogCollapse from "@/Components/Collapse/LogCollapse";
import LogActivityList from "@/Components/List/LogActivity";
import { Permission } from "@/Enums/Permission";

const ShowPage = ({ data, logs, user }: TPropsHeadcount): JSX.Element => {
    const isUsed = data.data.inUsed;
    const handleDelete = () => {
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
                    Inertia.delete(
                        `${EndpointRoute.DeleteHeadcount}/${data.data.id}`,
                    );
                },
            });
        }
    };

    const isHasPermissionEditHeadcount = checkPermission(
        user.info.role.permissions,
        Permission.editHeadcount,
    );
    const isHasPermissionDeleteSector = checkPermission(
        user.info.role.permissions,
        Permission.hapusHeadcount,
    );

    return (
        <Main title="Detail Headcount">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Headcount", href: Route.Headcounts },
                    { label: "Detail Headcount", href: null },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]}>
                        <Col span={24}>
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
                                ></Typography.Title>
                                <Space direction="horizontal" size={10}>
                                    {isHasPermissionEditHeadcount && (
                                        <Button type="ghost">
                                            <Link
                                                href={`${Route.UpdateHeadcount}/${data.data.id}`}
                                            >
                                                Edit
                                            </Link>
                                        </Button>
                                    )}
                                    {isHasPermissionDeleteSector && (
                                        <Button
                                            danger
                                            onClick={handleDelete}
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
                                        labelStyle={{
                                            color: "#919EAB",
                                            width: 200,
                                        }}
                                        bordered
                                    >
                                        <Descriptions.Item label="Nama Status">
                                            {data.data.name}
                                        </Descriptions.Item>
                                        <Descriptions.Item label="Tahun">
                                            {data.data.year}
                                        </Descriptions.Item>
                                        <Descriptions.Item label="Anggaran">
                                            {toCurrency(data.data.budget)}
                                        </Descriptions.Item>
                                        <Descriptions.Item label="Status">
                                            <Tag
                                                color={
                                                    +data.data.year ===
                                                    new Date().getFullYear()
                                                        ? "green"
                                                        : "red"
                                                }
                                            >
                                                {+data.data.year ===
                                                new Date().getFullYear()
                                                    ? "Aktif"
                                                    : "Tidak Aktif"}
                                            </Tag>
                                        </Descriptions.Item>
                                    </Descriptions>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Container>
            </MainContent>
            <LogSidebar>
                <LogCollapse>
                    <LogCollapse.Panel header="Log aktifitas" key="1">
                        <LogActivityList logs={logs} />
                    </LogCollapse.Panel>
                </LogCollapse>
            </LogSidebar>
        </Main>
    );
};

export default ShowPage;
