import {
    EProposalPhaseType,
    EProposalType,
    TDataProposalDetail,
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
    Modal,
    Row,
    Space,
    Tag,
    Typography,
} from "antd";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { ExclamationCircleFilled } from "@ant-design/icons";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsProposalDetail = {
    data: TDataProposalDetail;
};

const DetailPage = (props: TPropsProposalDetail) => {
    const { data } = props;
    const idnCurrency = new Intl.NumberFormat("id-ID");

    const handleButtonEdit = () => {
        return Inertia.replace(`${Route.UpdateProposal}/${data.id}`);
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
                Inertia.delete(`${EndpointRoute.DeleteProposal}/${data.id}`);
            },
        });
    };

    const getStatusByPhase = (record: TDataProposalDetail) => {
        let status = "";
        if (record.phase === EProposalPhaseType.FSA) status = record.status_fsa;
        if (record.phase === EProposalPhaseType.SURVEY)
            status = record.status_survey;
        if (record.phase === EProposalPhaseType.ASSESSMENT)
            status = record.status_assessment;
        if (status === null && !record.is_draft) status = "Proses";
        if (status === null && record.is_draft) status = "Draft";
        return `${status}${status === undefined ? "" : " "}${
            !record.is_draft ? record.phase : ""
        }`;
    };

    return (
        <>
            <Main
                title="Detail Proposal"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    { label: "Detail Proposal", href: null },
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
                                        color={
                                            data.is_rejected ? `red` : `blue`
                                        }
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {getStatusByPhase(data)}
                                    </Tag>
                                </Col>
                                <Col
                                    span={12}
                                    style={{
                                        textAlign: "end",
                                        display: "block",
                                    }}
                                >
                                    <Space direction="vertical">
                                        <Space>
                                            {!data.is_draft &&
                                                data.phase !==
                                                    EProposalPhaseType.DONE && (
                                                    <>
                                                        {data.type ===
                                                            EProposalType.TJSL && (
                                                            <Button
                                                                type="primary"
                                                                onClick={() =>
                                                                    Inertia.replace(
                                                                        data.url_type_tjsl,
                                                                    )
                                                                }
                                                            >
                                                                {data.phase}
                                                            </Button>
                                                        )}

                                                        {data.type ===
                                                            EProposalType.SMI_SHARE && (
                                                            <Button
                                                                type="primary"
                                                                onClick={() =>
                                                                    Inertia.replace(
                                                                        data.url_type_smi_share,
                                                                    )
                                                                }
                                                            >
                                                                {data.phase}
                                                            </Button>
                                                        )}
                                                    </>
                                                )}
                                            {data.is_draft && (
                                                <Button
                                                    onClick={handleButtonEdit}
                                                >
                                                    Edit
                                                </Button>
                                            )}
                                            {data.is_draft && (
                                                <Button
                                                    type="primary"
                                                    danger
                                                    onClick={handleDelete}
                                                >
                                                    Hapus
                                                </Button>
                                            )}
                                        </Space>
                                        <Space>
                                            {data.url_file_fsa
                                                ?.upload_file_url && (
                                                <Button
                                                    type="link"
                                                    href={
                                                        data.url_file_fsa
                                                            ?.upload_file_url
                                                    }
                                                    target="_blank"
                                                >
                                                    Final upload FSA
                                                </Button>
                                            )}
                                            {data.url_file_survey
                                                ?.upload_file_url && (
                                                <Button
                                                    type="link"
                                                    href={
                                                        data.url_file_survey
                                                            ?.upload_file_url
                                                    }
                                                    target="_blank"
                                                >
                                                    Final upload Survey
                                                </Button>
                                            )}
                                            {data.url_file_assessment
                                                ?.upload_file_url && (
                                                <Button
                                                    type="link"
                                                    href={
                                                        data.url_file_assessment
                                                            ?.upload_file_url
                                                    }
                                                    target="_blank"
                                                >
                                                    Final upload Assessment
                                                </Button>
                                            )}
                                        </Space>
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
                                                    {data.proposal_number}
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
                                                    {data.created_at}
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
                                                    {data.sector_name}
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
                                                    {data.stakeholder_proposer}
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
                                                    {
                                                        data.stakeholder_department
                                                    }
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
                                                    {data.title}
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
                                                    {data.type}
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
                                                    {data.description}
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
                                                    Penerima Bantuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {
                                                        data.beneficiary_company_name
                                                    }
                                                </Typography.Text>
                                            </Col>
                                        </Row>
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
                                                    {data.number_of_beneficiary}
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
                                                    {data.location_province}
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
                                                    Rp{" "}
                                                    {idnCurrency.format(
                                                        parseInt(
                                                            data.proposed_budget,
                                                        ),
                                                    )}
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
                                                    Rp{" "}
                                                    {idnCurrency.format(
                                                        parseInt(
                                                            data.approved_budget,
                                                        ),
                                                    )}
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
                                                    Dummy Data
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        {/* TODO: ask mas pace provide data assessment feedback */}
                                        {/* {assessment?.status ===
                                            EProposalStatus.Feedback && (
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
                                                        {
                                                            assessment
                                                                ?.approvals[
                                                                assessment
                                                                    ?.approvals
                                                                    .length - 1
                                                            ].notes
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                        )} */}
                                        {data.type === EProposalType.TJSL && (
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
                                                    <Checkbox
                                                        checked={
                                                            data.need_a_survey
                                                        }
                                                    >
                                                        Survey
                                                    </Checkbox>
                                                </Col>
                                            </Row>
                                        )}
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
                                                    style={{ color: "#01048A" }}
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
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
