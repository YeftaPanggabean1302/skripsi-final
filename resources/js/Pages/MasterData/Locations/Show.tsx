import React from "react";
import { Row, Descriptions, Typography, Space, Button, Col, Modal } from "antd";
import ExclamationCircleFilled from "@ant-design/icons/ExclamationCircleFilled";
import { Link } from "@inertiajs/inertia-react";
import { Inertia } from "@inertiajs/inertia";

import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import { TPropsLocation } from "../../../Modules/Locations";

const Show = ({ data }: TPropsLocation): JSX.Element => {

    const syncHandler = () => {
        // TODO
    }

    const deleteHandler = () => {
        Modal.confirm({
            title: "Are you sure delete this location?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`${EndpointRoute.DeleteLocation}/${data.id}`);
            },
        });
    }

    return (
        <Main
            title="Detail Wilayah"
            breadcrumbs={[
                { label: "Wilayah", href: `${Route.Locations}` },
                { label: "Detail", href: `${Route.Locations}/${data.id}` },
            ]}
        >
            <Row justify="space-between" style={{
                width: '100%',
                marginTop: '2rem',
            }}>
                <Typography.Title level={2} style={{
                    color: '#01048A',
                }}>
                    {data.name}
                </Typography.Title>
                <Space direction="horizontal" size={10}>
                    <Button
                        onClick={syncHandler}
                        type="primary"
                        style={{
                            backgroundColor: '#1890FF',
                        }}>
                        <img src="/images/sync-icon.svg" alt="sync" style={{marginRight: '12px'}} />
                        Sync
                    </Button>
                    <Button
                        type="ghost"
                        >
                        <Link href={`${Route.UpdateLocation}/${data.id}`}>Edit</Link>
                    </Button>
                    <Button
                        danger
                        onClick={deleteHandler}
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
                        column={{ xxl: 1, xl: 1, lg: 1, md: 1, sm: 1, xs: 1 }}
                        colon={false}
                        labelStyle={{ color: "#919EAB", width: 150 }}
                        bordered

                    >
                        <Descriptions.Item label="ID">
                            {data.id}
                        </Descriptions.Item>
                        <Descriptions.Item label="Nama">
                            {data.name}
                        </Descriptions.Item>
                        <Descriptions.Item label="Provinsi">
                            {data.province}
                        </Descriptions.Item>
                        <Descriptions.Item label="Kota">
                            {data.city}
                        </Descriptions.Item>
                        <Descriptions.Item label="Kecamatan">
                            {data.distinct}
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
        </Main>
    );
};

export default Show;
