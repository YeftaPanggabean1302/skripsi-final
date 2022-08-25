import {
    TDataProposal,
    TDataProposalForm,
    TPropsProposals,
} from "@/Modules/Proposals/Entity/Proposal";
import React from "react";
import { Inertia } from "@inertiajs/inertia";

import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    Button,
    Card,
    Checkbox,
    Col,
    Layout,
    Menu,
    Row,
    Space,
    Tag,
    Typography,
} from "antd";
import { Content } from "antd/lib/layout/layout";
import Sider from "antd/lib/layout/Sider";
import { BorderLeftOutlined, BorderRightOutlined } from "@ant-design/icons";
import SelectInput from "@/Components/Form/Inputs/SelectInput";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];
const DetailPage = (props: TPropsProposals) => {
    const { data } = props;

    return (
        <>
            <Main
                title="Detail Proposal"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    { label: "Detail", href: null },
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
                                        color={`blue`}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        Proses FSA
                                    </Tag>
                                </Col>
                                <Col span={12} style={{ textAlign: "end" }}>
                                    <Space>
                                        <Button type="primary">
                                            Upload FSA
                                        </Button>
                                        <Button>Edit</Button>
                                        <Button type="primary" danger>
                                            Cancel
                                        </Button>
                                    </Space>
                                </Col>
                            </Row>
                            <Card
                                style={{
                                    border: "1px solid #dadada",
                                    marginTop: "2rem",
                                }}
                            >
                                <Row gutter={[24, 24]}>
                                    <Col span={12}>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    No
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    29/SMI/TJSL/2022
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Tanggal
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    28 Februari 2022
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Sektor
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Peningkatan Kesehatan
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Pengusul
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    PT. Makmur Sejahtera
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    RIncian Kegiatan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    28 Februari 2022
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Stakeholder
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    NGO/Yayasan
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Judul Proposal
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Kerjasama Vaksin Jimpitan di
                                                    DIY
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Tipe Proposal
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    TJSL
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Rincian Kegiatan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Intensifikasi vaksinasi
                                                    anak-anak usia 6-11 tahun
                                                    dan diberi nama Vaksinasi
                                                    Jimpitan Anak-Anak (VJA).
                                                    Ketiga pola Vaksinasi
                                                    Jimpitan fokus dilakukan di
                                                    desa dengan mengedepankan
                                                    pola gotong-royong
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                    </Col>
                                    <Col span={12}>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Jumlah Penerima
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    2000
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Wilayah
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Jawa
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Anggaran Usulan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Rp 200.000.000
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Anggaran Disetujui
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Rp 180.000.000
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    PIC Staff TJLS
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Bagus Baskoro
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Keterangan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Intensifikasi vaksinasi
                                                    anak-anak usia 6-11 tahun
                                                    dan diberi nama Vaksinasi
                                                    Jimpitan Anak-Anak (VJA).
                                                    Ketiga pola Vaksinasi
                                                    Jimpitan fokus dilakukan di
                                                    desa dengan mengedepankan
                                                    pola gotong-royong
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Survey Lapangan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Checkbox checked={true}>
                                                    {" "}
                                                    Survey
                                                </Checkbox>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Card>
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
                                title="Workflow / Riwayat Proposal"
                            >
                                <SelectInput
                                    placeholder="Filter"
                                    label=""
                                    error=""
                                    labelCol={{ xs: 24 }}
                                    options={dummyFilter}
                                />

                                <Row>
                                    <Col span={7}>
                                        <Typography.Text
                                            style={{ color: "#01048A" }}
                                        >
                                            Anda
                                        </Typography.Text>
                                    </Col>
                                    <Col span={10}>
                                        <Typography.Text type="secondary">
                                            Menambahkan Proposal
                                        </Typography.Text>
                                    </Col>
                                    <Col span={7}>
                                        <Typography.Text type="secondary">
                                            13 April 2022
                                        </Typography.Text>
                                    </Col>
                                </Row>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
