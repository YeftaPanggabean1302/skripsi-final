import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { Link } from "@inertiajs/inertia-react";
import { Button, Col, Descriptions, Row, Space, Tag, Typography } from "antd";
import React from "react";

type TProps = {
    data: TDataReminder;
};

type TDataReminder = {
    id: number;
    name: string;
    duration_day: number;
    remind_day: number;
    is_repeat: boolean;
    is_active: boolean;
    every: string;
    created_at: string;
    created_by: string;
    updated_at: string;
    updated_by: string;
};

const Detail = (props: TProps): JSX.Element => {
    const {data} = props;

    const getStatusColor = (status: boolean) => {
        switch (status) {
            case true:
                return "green";
            default:
                return "red";
        }
    };

    return (
        <Main
            title="Detail Reminder"
            breadcrumbs={[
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
                        <Typography.Title level={5}>
                            Detail Reminder
                        </Typography.Title>
                    }
                >
                    <Container>
                        <Row gutter={30}>
                            <Col span={24}>
                                <Descriptions layout="horizontal" bordered>
                                    <Descriptions.Item label="Nama Reminder" span={6} labelStyle={{ width: '200px' }}>{data.name}</Descriptions.Item>
                                    <Descriptions.Item label="Durasi" span={6}>{data.duration_day} Hari</Descriptions.Item>
                                    <Descriptions.Item label="Reminder" span={6}>{data.remind_day} Hari</Descriptions.Item>
                                    <Descriptions.Item label="Repeat" span={6}>
                                        <Tag color={getStatusColor(data.is_repeat)}>
                                            {data.is_repeat ? 'Aktif' : 'Tidak Aktif'}
                                        </Tag>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Every" span={6}>{data.every}</Descriptions.Item>
                                    <Descriptions.Item label="Status" span={6}>
                                        <Tag color={getStatusColor(data.is_active)}>
                                            {data.is_active ? 'Aktif' : 'Tidak Aktif'}
                                        </Tag>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Tanggal Buat" span={6}>{data.created_at}</Descriptions.Item>
                                    <Descriptions.Item label="Dibuat Oleh" span={6}>{data.created_by}</Descriptions.Item>
                                    <Descriptions.Item label="Tanggal Ubah" span={6}>{data.updated_at}</Descriptions.Item>
                                    <Descriptions.Item label="Diubah Oleh" span={6}>{data.updated_by}</Descriptions.Item>
                                </Descriptions>
                            </Col>
                        </Row>
                    </Container>
                </BoxContainer>
            </Space>
        </Main>
    );
};

export default Detail;
