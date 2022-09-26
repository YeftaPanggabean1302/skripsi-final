import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TDataSPM } from "@/Modules/SPM";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Card,
    Col,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React from "react";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsSPMDetail = {
    data: TDataSPM;
};

const DetailPage = (props: TPropsSPMDetail) => {
    const { data } = props;

    const columns: TableColumnsType<TDataSPM> = React.useMemo(
        () => [
            {
                title: "Nama Dokumen Pendukung",
                dataIndex: "name",
                key: "name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.support_document?.name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#01058A",
                        }}
                    >
                        {record.attachment?.upload_file}
                    </Typography.Text>
                ),
            },
        ],
        [],
    );

    // TODO get from BE
    const dataSource = [];

    return (
        <>
            <Main
                title="Detail Surat Perintah Membayar"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar SPM", href: Route.SPM },
                    { label: "Detail SPM", href: null },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]} style={{ marginTop: "2rem" }}>
                        <Col span={18}>
                            <Row>
                                <Col span={12}>
                                    <Typography.Text type="secondary">
                                        Status SPM :
                                    </Typography.Text>
                                    <Tag
                                        color={`yellow`}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {`Feedback SPM`}
                                    </Tag>
                                </Col>
                                <Col span={12} style={{ textAlign: "end" }}>
                                    <Space>
                                        {/* TODO: handle permission */}
                                        <Button
                                            type="primary"
                                            onClick={() =>
                                                Inertia.visit(
                                                    `${Route.DecisionSPM}/${1}`,
                                                )
                                            }
                                        >
                                            Keputusan SPM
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
                                                    Nomor / Judul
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
                                                    Penerima Bantuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Universitas Indonesia -
                                                    Rstek
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Assessment
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                >
                                                    assessment_mesuji_rev_3_2022.pdf
                                                </Typography.Text>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Memo Pengajuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                >
                                                    memo_mesuji_rev_3_2022.pdf
                                                </Typography.Text>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    FPKK
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                >
                                                    fpkk_mesuji_rev_3_2022.pdf
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    BAST
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                >
                                                    bast_mesuji_rev_3_2022.pdf
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Jumlah Bantuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Rp. 337,250,000.00
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Metode Pembayaran
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Transfer - Yayasan Insan
                                                    Bumi Mandiri Bank Mandiri
                                                    KCP Bandung Kiaracondong
                                                    NoRek: 1300001XXXXX
                                                </Typography.Text>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lampiran SPM
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                >
                                                    spk_2022_bantuan_peralatan.pdf
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Card>

                            <BoxContainer
                                title={
                                    <Row justify="space-between" align="middle">
                                        <Col>
                                            <Typography.Title
                                                level={5}
                                                style={{ marginBottom: 0 }}
                                            >
                                                Daftar Dokumen Pendukung
                                            </Typography.Title>
                                        </Col>
                                    </Row>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={columns}
                                    dataSource={dataSource}
                                />
                            </BoxContainer>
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
                                    title="Workflow/Log Feedback SPM"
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
                                    title="Log History File SPM"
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
