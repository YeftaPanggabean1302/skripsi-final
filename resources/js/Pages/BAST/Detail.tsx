import React from "react";
import { Inertia } from "@inertiajs/inertia";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { Button, Card, Col, Modal, Row, Space, Tag, Typography } from "antd";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { EBastStatus, TDataBAST } from "@/Modules/BAST";
import { checkPermission } from "@/Utils/utils";
import { TUserInfo } from "@/Modules/User";
import { Permission } from "@/Enums/Permission";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsBASTDetail = {
    data: {
        data: TDataBAST;
    };
    user: TUserInfo;
};

const DetailPage = (props: TPropsBASTDetail) => {
    const {
        data: { data: bast },
    } = props;

    const getStatusBastColor = (status: string) => {
        switch (status) {
            case EBastStatus.Draft:
                return "red";
            case EBastStatus.Process:
                return "orange";
            case EBastStatus.Approval:
                return "green";
            default:
                return undefined;
        }
    };

    const permissions = props.user.info.role.permissions;

    return (
        <>
            <Main
                title="Detail Proposal"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: Route.BAST },
                    { label: "Detail BAST", href: null },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]} style={{ marginTop: "2rem" }}>
                        <Col span={18}>
                            <Row>
                                <Col span={12}>
                                    <Typography.Text type="secondary">
                                        Status Proposal :
                                    </Typography.Text>
                                    <Tag
                                        color={getStatusBastColor(bast.status)}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {bast.status}
                                    </Tag>
                                </Col>
                                <Col span={12} style={{ textAlign: "end" }}>
                                    <Space>
                                        {checkPermission(
                                            permissions,
                                            Permission.editBast,
                                        ) && (
                                            <Button
                                                type="primary"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.DecisionBAST}/${bast.id}`,
                                                    )
                                                }
                                            >
                                                Keputusan BAST
                                            </Button>
                                        )}

                                        {checkPermission(
                                            permissions,
                                            Permission.editBast,
                                        ) && (
                                            <Button
                                                type="primary"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.FinalBast}/${bast.id}`,
                                                    )
                                                }
                                            >
                                                Upload BAST Final
                                            </Button>
                                        )}

                                        {checkPermission(
                                            permissions,
                                            Permission.editBast,
                                        ) && (
                                            <Button
                                                type="ghost"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.UpdateBAST}/${bast.id}`,
                                                    )
                                                }
                                            >
                                                Edit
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
                                                    Nomor
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {bast.bast_number}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Nomor Proposal/Judul
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {bast.proposal_name}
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
                                                    {bast.company_name}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Pihak Kedua
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {bast.secondary_party}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lampiran BAST
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {bast.attachment}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Card>
                        </Col>
                        <Col span={6}>
                            <div
                                style={{
                                    border: "1px solid #dadada",
                                }}
                            >
                                <Card
                                    style={{
                                        border: "0px",
                                        borderBottom: "1px solid #dadada",
                                        minHeight: "21rem",
                                    }}
                                    headStyle={{
                                        borderBottom: "1.5px solid #dadada",
                                    }}
                                    title="Workflow / Log Feedback BAST"
                                >
                                    <SelectInput
                                        placeholder="Filter"
                                        label=""
                                        error=""
                                        labelCol={{ xs: 24 }}
                                        options={dummyFilter}
                                    />

                                    <Space direction="vertical" size="middle">
                                        {[
                                            {
                                                id: 1,
                                                actor: "Anda",
                                                action: "Menambahkan Proposal",
                                                date: "13 April 2022",
                                            },
                                            {
                                                id: 2,
                                                actor: "Anda",
                                                action: "Mengupdate Proposal",
                                                date: "14 April 2022",
                                            },
                                        ].map((log) => (
                                            <Row key={log.id}>
                                                <Col span={7}>
                                                    <Typography.Text
                                                        style={{
                                                            color: "#01048A",
                                                        }}
                                                    >
                                                        {log.actor}
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={10}>
                                                    <Typography.Text type="secondary">
                                                        {log.action}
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
                                <Card
                                    style={{
                                        border: "0px",
                                        minHeight: "21rem",
                                    }}
                                    headStyle={{
                                        borderBottom: "1.5px solid #dadada",
                                    }}
                                    title="Log History File BAST"
                                ></Card>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
