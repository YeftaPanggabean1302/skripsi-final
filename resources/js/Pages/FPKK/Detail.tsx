import Container from "@/Components/Container/Container";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { FPKKStatus, TPropsFPKK } from "@/Modules/FPKK";
import { formatCurrency } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Card, Col, Modal, Row, Space, Tag, Typography } from "antd";
import React from "react";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

const DetailPage = (props: TPropsFPKK) => {
    const { data } = props;

    const handleButtonEdit = () => {
        return Inertia.replace(`${Route.UpdateFPKK}/${data.id}`);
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
                Inertia.delete(`${EndpointRoute.DeleteFPKK}/${data.id}`);
            },
        });
    };

    const getStatusFpkkColor = (status: string) => {
        switch (status) {
            case FPKKStatus.DraftFPKK:
                return "red";
            case FPKKStatus.FeedbackFPKK:
                return "gold";
            case FPKKStatus.ApproveFPKK:
                return "green";
            default:
                return undefined;
        }
    };

    const handleEdit = () => {};

    const handleUploadFPKK = () => {};

    const handleFPKKApproval = () => {};

    const handleAddHeadcount = () => {};

    return (
        <>
            <Main
                title="Detail Formulir Persetujan Kegiatan Kesekretariatan"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar FPKK", href: Route.FPKK },
                    { label: "Detail FPKK", href: `${Route.FPKK}/${data?.id}` },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]} style={{ marginTop: "2rem" }}>
                        <Col span={18}>
                            <Row>
                                <Col span={8}>
                                    <Typography.Text type="secondary">
                                        Status Proposal :
                                    </Typography.Text>
                                    <Tag
                                        color={getStatusFpkkColor(data?.status)}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        Feedback FPKK
                                    </Tag>
                                </Col>

                                <Col span={16} style={{ textAlign: "end" }}>
                                    <Space>
                                        <Button
                                            type="primary"
                                            onClick={handleAddHeadcount}
                                        >
                                            Tambah Headcount
                                        </Button>
                                        <Button
                                            type="primary"
                                            style={{
                                                backgroundColor: "#01048A",
                                            }}
                                            onClick={handleFPKKApproval}
                                        >
                                            Keputusan FPKK
                                        </Button>

                                        {data?.status ===
                                            FPKKStatus.ApproveFPKK && (
                                            <Button
                                                type="primary"
                                                style={{
                                                    backgroundColor: "#01048A",
                                                }}
                                                onClick={handleUploadFPKK}
                                            >
                                                Upload FPKK
                                            </Button>
                                        )}

                                        <Button onClick={handleEdit}>
                                            Edit
                                        </Button>
                                        <Button
                                            type="primary"
                                            className="btn-danger"
                                            onClick={handleEdit}
                                        >
                                            Hapus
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
                                    <Col span={24}>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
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
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Nomor / Judul
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    29/SMI/TJSL/2022 - Bantuan
                                                    Peralatan Pendukung
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Lampiran Assessment
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    className="purple-text"
                                                    italic
                                                >
                                                    assessment_pt_antarajaya.pdf
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Lampiran Memo Penyaluran
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    className="purple-text"
                                                    italic
                                                >
                                                    memo_penyaluran_tahap_2_rev_3_2022.pdf
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Nama Kegiatan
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
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    RIncian Kegiatan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Penyaluran Anggaraan CSR PT
                                                    SMI dalam bentuk Bantuan
                                                    Pendidikan dan atau
                                                    Pelatihan berupa bantuan
                                                    penyediaan sarana
                                                    pembelajaran Tas Bakti Guru
                                                    Kunjung kepada 200 (dua
                                                    ratus) orang guru di Jawa
                                                    Barat, Banten dan Riau.
                                                    Penyaluran bantuan akan
                                                    dilaksanakan dengan 2 termin
                                                    terdiri: Termin I sebesar
                                                    70% sebesar Rp245.000.000
                                                    dan Termin II sebesar 30%
                                                    senilai Rp105.000.000 dari
                                                    total dana bantuan.
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Waktu Pelaksanaan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Maret 2022-Juli 2022
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Lampiran FPKK
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text
                                                    className="purple-text"
                                                    italic
                                                >
                                                    fpkk_mesuji_rev_3_2022.pdf
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Card>

                            <Typography.Title
                                level={4}
                                style={{ marginTop: "30px" }}
                            >
                                Headcount
                            </Typography.Title>

                            <Card
                                style={{
                                    border: "1px solid #dadada",
                                    marginTop: "2rem",
                                }}
                            >
                                <Row gutter={[24, 24]}>
                                    <Col span={24}>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Beban Headcount
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    DSP (310) - Beban Bina
                                                    Lingkungan (509030107)
                                                </Typography.Text>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Terpakai
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {formatCurrency(800000)}
                                                </Typography.Text>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Jumlah
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {formatCurrency(800000)}
                                                </Typography.Text>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={7}>
                                                <Typography.Text type="secondary">
                                                    Sisa
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {formatCurrency(800000)}
                                                </Typography.Text>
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
