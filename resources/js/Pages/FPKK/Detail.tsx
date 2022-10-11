import Container from "@/Components/Container/Container";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    FPKKPhase,
    EFPKKStatus,
    TDataFPKK,
    EHeadcountStatus,
} from "@/Modules/FPKK";
import { TDataHeadcountDisplay } from "@/Modules/Headcount";
import { getStatusProposal } from "@/Modules/Proposals/Data/Utils";
import { TDataUser } from "@/Modules/User";
import { formatCurrency } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Card, Col, Modal, Row, Space, Tag, Typography } from "antd";
import React from "react";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

interface IPropsDetailFPKK {
    data: {
        data: TDataFPKK;
    };
    headcountData?: {
        data: TDataHeadcountDisplay;
    };
    user: {
        info: TDataUser;
    };
    currentPhase: {
        data: FPKKPhase;
    };
}

const DetailPage = (props: IPropsDetailFPKK) => {
    const { data, headcountData, user } = props;

    const handleRevision = () => {
        Inertia.visit(`${Route.RevisionFPKK}/${data?.data.id}`);
    };

    const handleEdit = () => {
        Inertia.visit(`${Route.UpdateFPKK}/${data?.data.id}`);
    };

    const handleUploadFPKK = () => {
        Inertia.visit(`${Route.UploadFinalFPKK}/${data?.data.id}`);
    };

    const handleFPKKApproval = () => {
        Inertia.visit(`${Route.FPKK}/${data?.data.id}${Route.ApproveFPKK}`);
    };

    const handleHeadcountApproval = () => {
        Inertia.visit(
            `${Route.FPKK}/${data?.data.id}${Route.ApproveFPKKHeadcount}`,
        );
    };

    const handleAddHeadcount = () => {
        Inertia.visit(
            `${Route.FPKK}/${data?.data.id}${Route.CreateHeadcountFPKK}`,
        );
    };

    const handleDeleteFPKK = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`${EndpointRoute.DeleteFPKK}/${data.data.id}`);
            },
        });
    };

    return (
        <>
            <Main
                title="Detail Formulir Persetujan Kegiatan Kesekretariatan"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar FPKK", href: Route.FPKK },
                    {
                        label: "Detail FPKK",
                        href: `${Route.FPKK}/${data?.data.id}`,
                    },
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
                                        color={getStatusProposal(
                                            data?.data.status,
                                        )}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {data.data.status}
                                    </Tag>
                                </Col>

                                <Col span={16} style={{ textAlign: "end" }}>
                                    <Space>
                                        {data.data.status ===
                                            EFPKKStatus.Process &&
                                            !data.data?.headcount_status && (
                                                <Button
                                                    type="primary"
                                                    onClick={handleAddHeadcount}
                                                >
                                                    Tambah Headcount
                                                </Button>
                                            )}
                                        {data.data.status ===
                                            EFPKKStatus.Process &&
                                            data.data?.headcount_status ===
                                                EFPKKStatus.Feedback && (
                                                <Button
                                                    type="primary"
                                                    onClick={handleAddHeadcount}
                                                >
                                                    Revisi Headcount
                                                </Button>
                                            )}
                                        {data.data.status ===
                                            EFPKKStatus.Process &&
                                            data.data?.headcount_status ===
                                                EFPKKStatus.Approval && (
                                                <Button
                                                    type="primary"
                                                    style={{
                                                        backgroundColor:
                                                            "#01048A",
                                                    }}
                                                    onClick={
                                                        handleHeadcountApproval
                                                    }
                                                >
                                                    Keputusan Headcount
                                                </Button>
                                            )}

                                        {data.data.status ===
                                            EFPKKStatus.Approval && (
                                            <Button
                                                type="primary"
                                                style={{
                                                    backgroundColor: "#01048A",
                                                }}
                                                onClick={handleFPKKApproval}
                                            >
                                                Keputusan FPKK
                                            </Button>
                                        )}
                                        {data.data.status ===
                                            EFPKKStatus.UploadFinal && (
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

                                        {data.data.status ===
                                            EFPKKStatus.Draft &&
                                            Number(data.data.created_by) ===
                                                user.info.id && (
                                                <Button onClick={handleEdit}>
                                                    Edit
                                                </Button>
                                            )}
                                        {data.data.status ===
                                            EFPKKStatus.Feedback &&
                                            Number(data.data.created_by) ===
                                                user.info.id && (
                                                <Button
                                                    onClick={handleRevision}
                                                >
                                                    Revisi
                                                </Button>
                                            )}

                                        {data.data.status ===
                                            EFPKKStatus.Draft &&
                                            Number(data.data.created_by) ===
                                                user.info.id && (
                                                <Button
                                                    danger
                                                    type="primary"
                                                    onClick={handleDeleteFPKK}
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
                                                    {data.data.fpkk_number}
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
                                                    {data.data.proposal_name}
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
                                                <Typography.Link
                                                    href={
                                                        data.data
                                                            .assessment_attachment
                                                            ?.upload_file_url
                                                    }
                                                    target="_blank"
                                                    className="purple-text"
                                                    italic
                                                >
                                                    {
                                                        data.data
                                                            .assessment_attachment
                                                            ?.upload_file
                                                    }
                                                </Typography.Link>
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
                                                <Typography.Link
                                                    href={
                                                        data.data
                                                            .memo_attachment
                                                            ?.upload_file_url
                                                    }
                                                    target="_blank"
                                                    className="purple-text"
                                                    italic
                                                >
                                                    {
                                                        data.data
                                                            .memo_attachment
                                                            ?.upload_file
                                                    }
                                                </Typography.Link>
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
                                                    {data.data.activity_name}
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
                                                    {
                                                        data.data
                                                            .activity_description
                                                    }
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
                                                    {
                                                        data.data
                                                            .implementation_start_date
                                                    }{" "}
                                                    -{" "}
                                                    {
                                                        data.data
                                                            .implementation_end_date
                                                    }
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
                                                <Typography.Link
                                                    href={
                                                        data.data.attachment
                                                            .upload_file_url
                                                    }
                                                    target="_blank"
                                                    className="purple-text"
                                                    italic
                                                >
                                                    {
                                                        data.data.attachment
                                                            .upload_file
                                                    }
                                                </Typography.Link>
                                            </Col>
                                        </Row>
                                        {data.data.status ===
                                            EFPKKStatus.Feedback && (
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        Feedback
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.data
                                                                .feedback_note
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                        )}
                                    </Col>
                                </Row>
                            </Card>

                            {headcountData && (
                                <>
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
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={7}>
                                                        <Typography.Text type="secondary">
                                                            Beban Headcount
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {
                                                                headcountData
                                                                    ?.data.name
                                                            }
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>

                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={7}>
                                                        <Typography.Text type="secondary">
                                                            Jumlah
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {formatCurrency(
                                                                headcountData
                                                                    ?.data
                                                                    .budget,
                                                            )}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>

                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={7}>
                                                        <Typography.Text type="secondary">
                                                            Terpakai
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {formatCurrency(
                                                                data.data
                                                                    .allocated_budget,
                                                            )}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>

                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={7}>
                                                        <Typography.Text type="secondary">
                                                            Sisa
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {formatCurrency(
                                                                Number(
                                                                    headcountData
                                                                        ?.data
                                                                        .budget,
                                                                ) -
                                                                    Number(
                                                                        data
                                                                            .data
                                                                            .allocated_budget,
                                                                    ),
                                                            )}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                                {data.data.headcount_status ===
                                                    EHeadcountStatus.FEEDBACK && (
                                                    <Row
                                                        gutter={[16, 24]}
                                                        style={{
                                                            marginBottom:
                                                                "1rem",
                                                        }}
                                                    >
                                                        <Col span={7}>
                                                            <Typography.Text type="secondary">
                                                                Feedback
                                                                Headcount
                                                            </Typography.Text>
                                                        </Col>
                                                        <Col span={15}>
                                                            <Typography.Text>
                                                                {
                                                                    data.data
                                                                        .headcount_feedback
                                                                }
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>
                                                )}
                                            </Col>
                                        </Row>
                                    </Card>
                                </>
                            )}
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
