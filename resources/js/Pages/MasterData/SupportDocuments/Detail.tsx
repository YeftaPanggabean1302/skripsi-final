import { Link } from "@inertiajs/inertia-react";
import { TDataSupportDocument } from "../../../Modules/SupportDocument";
import { Button, Col, Modal, Row, Space, Tag, Typography } from "antd";
import React from "react";
import Container from "../../../Components/Container/Container";
import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import MainContent from "@/Components/Container/MainContent";

type TPropsSupportDocument = {
    data: TDataSupportDocument;
};

const DetailPage = (props: TPropsSupportDocument): JSX.Element => {
    const { data } = props;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeleteSupportDocument}/${data.id}`);
    };

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?, data yang dihapus dapat mempengaruhi pada data lainnya, pastikan data ini tidak digunakan.",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                onDelete();
            },
        });
    };

    return (
        <Main title="Detail Dokumen Pendukung">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Master Data",
                        href: null,
                    },
                    {
                        label: "Daftar Dokumen Pendukung",
                        href: Route.SupportDocument,
                    },
                    {
                        label: "Detail Dokumen Pendukung",
                        href: `${Route.SupportDocument}/${data?.id}`,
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
                        <Button type="ghost">
                            <Link
                                href={`${Route.UpdateSupportDocument}/${data?.id}`}
                            >
                                Edit
                            </Link>
                        </Button>
                        <Button danger onClick={handleDelete} type="primary">
                            Hapus
                        </Button>
                    </Space>
                </Row>
                <Container>
                    <Space
                        size="large"
                        direction="vertical"
                        style={{ width: "100%" }}
                    >
                        <Row justify="start">
                            <Col xl={3}>
                                <p className="label">Nama Dokumen</p>
                            </Col>
                            <Col xl={6}>
                                <Typography.Text type="secondary">
                                    {data?.name}
                                </Typography.Text>
                            </Col>
                        </Row>
                        <Row justify="start">
                            <Col xl={3}>
                                <p className="label">Modul</p>
                            </Col>
                            <Col xl={6}>
                                <Typography.Text type="secondary">
                                    {data?.module}
                                </Typography.Text>
                            </Col>
                        </Row>
                        <Row justify="start">
                            <Col xl={3}>
                                <p className="label">Status</p>
                            </Col>
                            <Col xl={6}>
                                <Tag color={data?.is_active ? "green" : "red"}>
                                    {data?.is_active ? "Active" : "Not Active"}
                                </Tag>
                            </Col>
                        </Row>
                        <Row justify="start">
                            <Col xl={3}>
                                <p className="label">Tipe Dokumen</p>
                            </Col>
                            <Col xl={6}>
                                <Typography.Text type="secondary">
                                    {data?.document_types}
                                </Typography.Text>
                            </Col>
                        </Row>
                    </Space>
                </Container>
            </MainContent>
        </Main>
    );
};

export default DetailPage;
