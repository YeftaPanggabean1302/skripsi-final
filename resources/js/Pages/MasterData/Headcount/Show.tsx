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
import { toCurrency } from "@/Utils/utils";
import { EndpointRoute, Route } from "@/Enums/Route";
import Container from "@/Components/Container/Container";

const ShowPage = ({ data }: TPropsHeadcount): JSX.Element => {
    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?, data yang dihapus dapat mempengaruhi pada data lainnya, pastikan data ini tidak digunakan.",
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
    };

    return (
        <Main
            title="Detail Headcount"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Daftar Headcount", href: Route.Headcounts },
                { label: "Detail Headcount", href: null },
            ]}
        >
            <Container>
                <Row gutter={[16, 24]}>
                    <Col span={18}>
                        <Row
                            justify="space-between"
                            style={{
                                width: "100%",
                            }}
                        >
                            <Typography.Title
                                level={2}
                                style={{
                                    color: "#01048A",
                                }}
                            ></Typography.Title>
                            <Space direction="horizontal" size={10}>
                                <Button type="ghost">
                                    <Link
                                        href={`${Route.UpdateHeadcount}/${data.data.id}`}
                                    >
                                        Edit
                                    </Link>
                                </Button>
                                <Button
                                    danger
                                    onClick={handleDelete}
                                    type="primary"
                                >
                                    Hapus
                                </Button>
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
                    <Col span={6}>
                        <Card
                            style={{
                                border: "1px solid #dadada",
                                minHeight: "42rem",
                                // height: "48rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Log aktifitas"
                        >
                            <Space direction="vertical" size="middle">
                                {[
                                    {
                                        id: 1,
                                        type: "Create",
                                        description:
                                            "Membuat beban biaya 1,000,000",
                                        date: "14 April 2022",
                                    },
                                    {
                                        id: 2,
                                        type: "Proposal",
                                        description: "Mengambil dana 1,000,000",
                                        date: "13 April 2022",
                                    },
                                ].map((log) => (
                                    <Row key={log.id}>
                                        <Col span={7}>
                                            <Typography.Text
                                                style={{ color: "#01048A" }}
                                            >
                                                {log.type}
                                            </Typography.Text>
                                        </Col>
                                        <Col span={10}>
                                            <Typography.Text type="secondary">
                                                {log.description}
                                            </Typography.Text>
                                        </Col>
                                        <Col span={7}>
                                            <Typography.Text type="secondary">
                                                {log.date}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                ))}
                            </Space>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </Main>
    );
};

export default ShowPage;
