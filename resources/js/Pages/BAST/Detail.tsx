import React from "react";
import { Inertia } from "@inertiajs/inertia";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { Button, Card, Col, Modal, Row, Space, Tag, Typography } from "antd";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { TDataBAST } from "@/Modules/BAST";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsBASTDetail = {
    data: TDataBAST;
};

const DetailPage = (props: TPropsBASTDetail) => {
    const { data } = props;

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
                                        color={`yellow`}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {`Feedback FPKK`}
                                    </Tag>
                                </Col>
                                <Col span={12} style={{ textAlign: "end" }}>
                                    <Space>
                                        {/* TODO: handle permission */}
                                        {true ? (
                                            <>
                                                <Button
                                                    type="primary"
                                                    onClick={() =>
                                                        Inertia.visit(
                                                            `${
                                                                Route.DecisionBAST
                                                            }/${1}`,
                                                        )
                                                    }
                                                >
                                                    Upload BAST Final
                                                </Button>
                                                <Button
                                                    type="ghost"
                                                    onClick={() =>
                                                        Inertia.visit(
                                                            `${
                                                                Route.UpdateBAST
                                                            }/${1}`,
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    type="primary"
                                                    danger
                                                    onClick={() => null}
                                                >
                                                    Hapus
                                                </Button>
                                            </>
                                        ) : (
                                            <Button
                                                type="primary"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${
                                                            Route.DecisionBAST
                                                        }/${1}`,
                                                    )
                                                }
                                            >
                                                Keputusan BAST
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
                                                    {`M-394/SMI/DMR/DH/1021`}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    No Memo DSP
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {`M-069/SMI/DMR/DSP/0921`}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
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
                                                    {`234/TJSL/SMI/03/02/2022`}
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
                                                    {`Universitas Indonesia - Bagian Riset dan Teknologi`}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Perihal
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {`Hasil Review Draf Perjanjian Kerjasama antara PT Sarana Multi Infrastruktur (Persero) (“PT SMI”) dengan Yayasan Jaga Pendidikan Indonesia (“Yayasan”) tentang Bantuan Pendidikan dan/atau Pelatihan Melalui Dukungan Penyediaan Fasilitas Mengajar Guru Berupa Tas Bakti Guru Kunjung.`}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lampiran Hasil Review Draft
                                                    PKS
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                        cursor: "pointer",
                                                    }}
                                                    onClick={() => null}
                                                    italic
                                                >
                                                    {`hasil_review_draft_pks_UI_2022.pdf`}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lampiran Legal Review
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                        cursor: "pointer",
                                                    }}
                                                    onClick={() => null}
                                                    italic
                                                >
                                                    {`legal_review_UI_2022.pdf`}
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
                                        // height: "48rem",
                                    }}
                                    headStyle={{
                                        borderBottom: "1.5px solid #dadada",
                                    }}
                                    title="Log History File Legal Review"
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
                                        // height: "48rem",
                                    }}
                                    headStyle={{
                                        borderBottom: "1.5px solid #dadada",
                                    }}
                                    title="Workflow / Log Feedback Legal Review"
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
