import React from "react";
import { Row, Descriptions, Typography, Space, Button, Col, Modal } from "antd";
import ExclamationCircleFilled from "@ant-design/icons/ExclamationCircleFilled";
import { Link } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";

import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TPropsSector } from "@/Modules/Sectors";
import { MoneyFormatter } from "@/Utils/utils";

const ShowPage = ({ data }: TPropsSector): JSX.Element => {
    const deleteHandler = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?, data yang dihapus dapat mempengaruhi pada data lainnya, pastikan data ini tidak digunakan.",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`${EndpointRoute.DeleteSector}/${data.id}`);
            },
        });
    };

    return (
        <Main
            title="Detail Sektor"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Daftar Sektor", href: Route.Sectors },
                { label: "Detail Sektor", href: `${Route.Sectors}/${data.id}` },
            ]}
        >
            <Row
                justify="space-between"
                style={{
                    width: "100%",
                    marginTop: "2rem",
                }}
            >
                <Typography.Title
                    level={2}
                    style={{
                        color: "#01048A",
                    }}
                >
                    {/* {data.village} */}
                </Typography.Title>
                <Space direction="horizontal" size={10}>
                    <Button type="ghost">
                        <Link href={`${Route.UpdateSector}/${data.id}`}>
                            Edit
                        </Link>
                    </Button>
                    <Button danger onClick={deleteHandler} type="primary">
                        Hapus
                    </Button>
                </Space>
            </Row>
            <Row className="detail-card">
                <Col span={24}>
                    <Descriptions
                        title=""
                        column={{ xxl: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1 }}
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
                            {MoneyFormatter.format(data.budget_amount)}
                        </Descriptions.Item>
                        <Descriptions.Item label="Status">
                            {data.is_active ? "Aktif" : "Tidak Aktif"}
                        </Descriptions.Item>
                    </Descriptions>
                </Col>
            </Row>
        </Main>
    );
};

export default ShowPage;
