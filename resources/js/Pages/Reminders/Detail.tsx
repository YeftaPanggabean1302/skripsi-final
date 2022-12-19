import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TDataReminder } from "@/Modules/Reminder";
import { Link } from "@inertiajs/inertia-react";
import { Button, Col, Descriptions, Row, Space, Tag, Typography } from "antd";
import { sanitize } from "dompurify";
import React from "react";

type TProps = {
    data: TDataReminder;
};

const Detail = (props: TProps): JSX.Element => {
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
        <Main title="Detail Reminder">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Reminder", href: Route.Reminder },
                    { label: "Detail Reminder", href: null },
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
                                    href={`${Route.UpdateReminder}/${data.id}`}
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
                                Detail Reminder
                            </Typography.Title>
                        }
                    >
                        <Container>
                            <Row gutter={30}>
                                <Col span={24}>
                                    <Descriptions layout="horizontal" bordered>
                                        <Descriptions.Item
                                            label="Nama Reminder"
                                            span={spanCount}
                                            labelStyle={{ width: "200px" }}
                                        >
                                            {data.name}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Durasi"
                                            span={spanCount}
                                        >
                                            {data.duration_day} Hari
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Reminder"
                                            span={spanCount}
                                        >
                                            {data.remind_day} Hari
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Repeat"
                                            span={spanCount}
                                        >
                                            <Tag
                                                color={getStatusColor(
                                                    data.is_repeat,
                                                )}
                                            >
                                                {data.is_repeat
                                                    ? "Aktif"
                                                    : "Tidak Aktif"}
                                            </Tag>
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Every"
                                            span={spanCount}
                                        >
                                            {data.every}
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
                                            label="Dikirim via"
                                            span={spanCount}
                                        >
                                            {data.is_whatsapp
                                                ? "Whatsapp"
                                                : "Email"}
                                        </Descriptions.Item>
                                        <Descriptions.Item
                                            label="Kepada"
                                            span={spanCount}
                                        >
                                            {data.to_label}
                                        </Descriptions.Item>
                                        {!data.is_whatsapp && (
                                            <>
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
                                                    label="Judul"
                                                    span={spanCount}
                                                >
                                                    {data.subject}
                                                </Descriptions.Item>
                                            </>
                                        )}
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
