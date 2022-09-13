import HeaderTitle from "../../../Components/Text/HeaderTitle";
import { Link } from "@inertiajs/inertia-react";
import { TDataStakeholder } from "../../../Modules/Stakeholders";
import { Button, Col, Modal, Row, Space, Tag, Typography } from "antd";
import React from "react";
import Container from "../../../Components/Container/Container";
import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";

type TPropsStakeholder = {
    data: TDataStakeholder;
};

const DetailPage = (props: TPropsStakeholder): JSX.Element => {
    const { data } = props;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeleteStakeholder}/${data.id}`);
    };

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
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
        <Main
            title="Detail Dokumen Pendukung"
            breadcrumbs={[
                {
                    label: "Daftar Dokumen Pendukung",
                    href: `${Route.Stakeholders}`,
                },
                {
                    label: "Detail Dokumen Pendukung",
                    href: `${Route.Stakeholders}/${data?.id}`,
                },
            ]}
        >
            <Row
                justify="space-between"
                style={{
                    width: "100%",
                }}
            >
                <HeaderTitle title="Detail Stakeholder" />

                <Space direction="horizontal" size={10}>
                    <Button type="ghost">
                        <Link href={`${Route.UpdateStakeholder}/${data?.id}`}>
                            Edit
                        </Link>
                    </Button>
                    <Button danger onClick={handleDelete} type="primary">
                        Hapus
                    </Button>
                </Space>
            </Row>
            <Container>
                <Row>
                    <Col xl={12}>
                        <Space
                            size="large"
                            direction="vertical"
                            style={{ width: "100%" }}
                        >
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Nama Lengkap</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {`${data.title} ${data.name}`}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Jabatan</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.department}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">SCR</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.scr}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Institusi</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.institution}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Direktorat</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.directorate}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Alamat</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.address}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Divisi SCR</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.scr_division}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Group Stakeholder</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.stakeholder_group}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">CP Stakeholder</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.proposer}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Status</p>
                                </Col>
                                <Col xl={18}>
                                    <Tag
                                        color={data.is_active ? "green" : "red"}
                                    >
                                        {data.is_active ? "Active" : "Inactive"}
                                    </Tag>
                                </Col>
                            </Row>
                        </Space>
                    </Col>
                    <Col xl={12}>
                        <Space
                            size="large"
                            direction="vertical"
                            style={{ width: "100%" }}
                        >
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">No Tlp</p>
                                </Col>
                                <Col xl={18}>
                                    <Space direction="vertical">
                                        <Typography.Text type="secondary">
                                            {data.phone1}
                                        </Typography.Text>
                                        {data.phone2 && (
                                            <Typography.Text type="secondary">
                                                {data.phone2}
                                            </Typography.Text>
                                        )}
                                        {data.phone3 && (
                                            <Typography.Text type="secondary">
                                                {data.phone3}
                                            </Typography.Text>
                                        )}
                                        {data.phone4 && (
                                            <Typography.Text type="secondary">
                                                {data.phone4}
                                            </Typography.Text>
                                        )}
                                    </Space>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Mobile</p>
                                </Col>
                                <Col xl={18}>
                                    <Typography.Text type="secondary">
                                        {data.mobile}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Fax</p>
                                </Col>
                                <Col xl={18}>
                                    <Space direction="vertical">
                                        <Typography.Text type="secondary">
                                            {data.fax1 || "-"}
                                        </Typography.Text>
                                        {data.fax2 && (
                                            <Typography.Text type="secondary">
                                                {data.fax2}
                                            </Typography.Text>
                                        )}
                                    </Space>
                                </Col>
                            </Row>
                            <Row justify="start">
                                <Col xl={6}>
                                    <p className="label">Email</p>
                                </Col>
                                <Col xl={18}>
                                    <Space direction="vertical">
                                        <Typography.Text type="secondary">
                                            {data.email1}
                                        </Typography.Text>
                                        {data.email2 && (
                                            <Typography.Text type="secondary">
                                                {data.email2}
                                            </Typography.Text>
                                        )}
                                        {data.email3 && (
                                            <Typography.Text type="secondary">
                                                {data.email3}
                                            </Typography.Text>
                                        )}
                                        {data.email4 && (
                                            <Typography.Text type="secondary">
                                                {data.email4}
                                            </Typography.Text>
                                        )}
                                    </Space>
                                </Col>
                            </Row>
                        </Space>
                    </Col>
                </Row>
            </Container>
        </Main>
    );
};

export default DetailPage;
