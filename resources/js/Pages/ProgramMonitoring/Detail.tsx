import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TProgramMonitoringActivity, TProgramMonitoringAttachment, TPropsProgramMonitoringDetail } from "@/Modules/ProgramMonitoring";
import { checkPermission } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Card, Col, Modal, Row, Space, Table, TableColumnsType, Tag, Typography } from "antd";
import moment from "moment";
import React from "react";

const workflowLogColumns: TableColumnsType<TProgramMonitoringActivity> = [
    {
        title: "Tanggal",
        dataIndex: "created_at",
        key: "created_at",
    },
    {
        title: "User",
        dataIndex: "causer_name",
        key: "causer_name",
    },
    {
        title: "Role",
        dataIndex: "causer_role_name",
        key: "causer_role_name",
    },
    {
        title: "Keterangan",
        dataIndex: "description",
        key: "description",
    },
];

const DetailPage = (props: TPropsProgramMonitoringDetail) => {
    const { data } = props;

    const permissions = props.user.info.role.permissions;

    const isShowEdit = checkPermission(
        permissions,
        Permission.editPemantauanProgram,
    );

    const isShowDelete = checkPermission(
        permissions,
        Permission.hapusPemantauanProgram,
    );

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.ProgramMonitoring}/${data.id}`);
    };

    const workflowAttachmentColumns: TableColumnsType<TProgramMonitoringAttachment> = [
        {
            title: "Tanggal",
            dataIndex: "created_at",
            key: "created_at",
            render: (record) =>
                moment(record, "DD-MM-YYYY hh:mm:ss").format("DD MMMM YYYY"),
        },
        {
            title: "Revisi",
            render: (record, row, i) => (
                <div key={i}>{data.attachments.length - i - 1}</div>
            ),
        },
        {
            title: "Lampiran",
            dataIndex: "upload_file",
            key: "upload_file",
            render: (record, row, i) => {
                return (
                    <Typography.Link
                        key={i}
                        style={{
                            color: "#01048A",
                            cursor: "pointer",
                        }}
                        target="_blank"
                        href={row.upload_file_url}
                        italic
                    >
                        {record}
                    </Typography.Link>
                );
            },
        },
    ];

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
        <>
            <Main
                title="Pemantauan Program"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    {
                        label: "Daftar Pemantauan Program TJSL",
                        href: Route.ProgramMonitoring,
                    },
                    { label: "Detail Pemantauan Program TJSL", href: null },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]}>
                        <Col span={24}>
                            <Row>
                                <Col span={12}>
                                    <Typography.Text type="secondary">
                                        Progress Program TJSL :
                                    </Typography.Text>
                                    <Tag
                                        color={"yellow"}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {data?.progress} %
                                    </Tag>
                                </Col>
                                <Col span={12} style={{ textAlign: "end" }}>
                                    <Space>
                                        {isShowEdit && (
                                            <Button
                                                type="ghost"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.UpdateProgramMonitoring}/${data?.id}`,
                                                    )
                                                }
                                            >
                                                Edit
                                            </Button>
                                        )}

                                        {isShowDelete && (
                                            <Button
                                                danger
                                                onClick={handleDelete}
                                                type="primary"
                                            >
                                                Hapus
                                            </Button>
                                        )}
                                    </Space>
                                </Col>
                            </Row>
                            <Card
                                style={{
                                    border: "1px solid #dadada",
                                    marginTop: "2rem",
                                }}
                            >
                                <Row>
                                    <Col span={24}>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    No Proposal
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?.proposal_number ||
                                                        "-"}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Judul
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?.title || "-"}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Penerima Bantuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?.beneficiary_company_name ||
                                                        "-"}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Pembuat Laporan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?.user_name || "-"}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lokasi Bantuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Desa{" "}
                                                    {data?.locations?.village}{" "}
                                                    Kecamatan{" "}
                                                    {data?.locations?.district},{" "}
                                                    {data?.locations?.city},
                                                    Provinsi{" "}
                                                    {data?.locations?.province}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lampiran Laporan Pemantauan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Link
                                                    target="_blank"
                                                    href={
                                                        data?.attachment
                                                            ?.upload_file_url
                                                    }
                                                    italic
                                                    style={{
                                                        color: "#01058A",
                                                    }}
                                                >
                                                    {data?.attachment
                                                        ?.upload_file || "-"}
                                                </Typography.Link>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Card>
                        </Col>

                        <Col span={24}>
                            <BoxContainer
                                title={
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Workflow/Log Pemantauan Program
                                    </Typography.Title>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={workflowLogColumns}
                                    dataSource={data.activities}
                                    rowKey="id"
                                    pagination={false}
                                />
                            </BoxContainer>

                            <BoxContainer
                                title={
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Log History File Pemantauan Program
                                    </Typography.Title>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={workflowAttachmentColumns}
                                    dataSource={data.attachments}
                                    rowKey="id"
                                    pagination={false}
                                />
                            </BoxContainer>
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
