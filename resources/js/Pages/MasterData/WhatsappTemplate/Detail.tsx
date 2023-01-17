import React from "react";
import { Row, Descriptions, Typography, Space, Button, Col } from "antd";
import { Link } from "@inertiajs/inertia-react";

import { Main } from "@/Layouts/Main";
import { TPropsWhatsappTemplate } from "@/Modules/WhatsappTemplate";
import { Route } from "@/Enums/Route";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const DetailPage = ({ data, user }: TPropsWhatsappTemplate): JSX.Element => {
    const isHasPermissionEditWhatsappTemplate = checkPermission(
        user.info.role.permissions,
        Permission.editWhatsappTemplate,
    );

    return (
        <Main title="Detail Whatsapp Template">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    {
                        label: "Daftar Whatsapp Template",
                        href: Route.WhatsappTemplate,
                    },
                    { label: "Detail Whatsapp Template", href: null },
                ]}
            >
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
                                {isHasPermissionEditWhatsappTemplate && (
                                    <Button type="ghost">
                                        <Link
                                            href={`${Route.UpdateWhatsappTemplate}/${data.data.id}`}
                                        >
                                            Edit
                                        </Link>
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
                                    <Descriptions.Item label="Nama">
                                        {data.data.name}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Namespace">
                                        {data.data.namespace}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Status">
                                        {data.data.is_active
                                            ? "Aktif"
                                            : "Tidak Aktif"}
                                    </Descriptions.Item>
                                </Descriptions>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
};

export default DetailPage;
