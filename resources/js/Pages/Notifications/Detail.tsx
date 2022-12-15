import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { Link } from "@inertiajs/inertia-react";
import { Button, Col, Descriptions, Row, Space, Tag, Typography } from "antd";
import React from "react";
import { sanitize } from "dompurify";
import { TPropsNotificationSetting } from "@/Modules/Notifications";
import MainContent from "@/Components/Container/MainContent";

const Detail = (props: TPropsNotificationSetting): JSX.Element => {
    const { data } = props;
    const spanCount = 3;

    const getStatusColor = (status: boolean) => {
        switch (status) {
            case true:
                return "green";
            default:
                return "red";
        }
    };

    return (
        <Main title="Detail Notifikasi">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Notifikasi", href: Route.Notification },
                    { label: "Detail Notifikasi", href: null },
                ]}
            >
                <Space
                    direction="vertical"
                    size="middle"
                    style={{ display: "flex" }}
                >
                    <Row align="middle" justify="space-between">
                        <HeaderTitle title="" />

                        <Space direction="horizontal" size={10}>
                            <Button type="primary">
                                <Link
                                    href={`${Route.UpdateNotification}/${data.id}`}
                                >
                                    Edit
                                </Link>
                            </Button>
                        </Space>
                    </Row>

                    <BoxContainer
                        title={
                            <Typography.Title
                                style={{ color: "white" }}
                                level={5}
                            >
                                Detail Notifikasi
                            </Typography.Title>
                        }
                    >
                        <Container>
                            <Row gutter={30}>
                                <Col span={24}>
                                    <Descriptions layout="horizontal" bordered>
                                        <Descriptions.Item
                                            label="Modul"
                                            span={spanCount}
                                            labelStyle={{ width: "200px" }}
                                        >
                                            {data.module}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Trigger"
                                            span={spanCount}
                                        >
                                            {data.trigger}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="To"
                                            span={spanCount}
                                        >
                                            {data.to}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Cc"
                                            span={spanCount}
                                        >
                                            {data.cc}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Bcc"
                                            span={spanCount}
                                        >
                                            {data.bcc}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Subject"
                                            span={spanCount}
                                        >
                                            {data.subject}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Body"
                                            span={spanCount}
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    // eslint-disable-next-line @typescript-eslint/naming-convention
                                                    __html: sanitize(data.body),
                                                }}
                                            />
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Template Namespace"
                                            span={spanCount}
                                        >
                                            {data.template_namespace}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Template Name"
                                            span={spanCount}
                                        >
                                            {data.template_name}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Notif WhatsApp"
                                            span={spanCount}
                                        >
                                            <Tag
                                                color={getStatusColor(
                                                    data.is_whatsapp,
                                                )}
                                            >
                                                {data.is_whatsapp
                                                    ? "Aktif"
                                                    : "Tidak Aktif"}
                                            </Tag>
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Notif Email"
                                            span={spanCount}
                                        >
                                            <Tag
                                                color={getStatusColor(
                                                    data.is_email,
                                                )}
                                            >
                                                {data.is_email
                                                    ? "Aktif"
                                                    : "Tidak Aktif"}
                                            </Tag>
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Status"
                                            span={spanCount}
                                        >
                                            <Tag
                                                color={getStatusColor(
                                                    data.is_active,
                                                )}
                                            >
                                                {data.is_active
                                                    ? "Aktif"
                                                    : "Tidak Aktif"}
                                            </Tag>
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Tanggal Buat"
                                            span={spanCount}
                                        >
                                            {data.created_at}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Dibuat Oleh"
                                            span={spanCount}
                                        >
                                            {data.created_by}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Tanggal Ubah"
                                            span={spanCount}
                                        >
                                            {data.updated_at}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Diubah Oleh"
                                            span={spanCount}
                                        >
                                            {data.updated_by}
                                        </Descriptions.Item>
                                    </Descriptions>
                                </Col>
                            </Row>
                        </Container>
                    </BoxContainer>
                </Space>
            </MainContent>
        </Main>
    );
};

export default Detail;
