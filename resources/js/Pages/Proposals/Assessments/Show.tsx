/* eslint-disable @typescript-eslint/naming-convention */
import { Main } from "@/Layouts/Main";
import React from "react";
import { Route } from "@/Enums/Route";
import { Button, Col, Row, Space, Tag, Typography } from "antd";
import Title from "antd/lib/typography/Title";
import { Inertia } from "@inertiajs/inertia";
import { TDataAssessmentDetail } from "@/Modules/Proposals/Entity/Assessment";
import { EProposalStatus, TDataProposalDetail } from "@/Modules/Proposals";
import { EApprovalState } from "@/Modules/Approvals";
import { toCapitalCase } from "@/Utils/string";
import { TDataUser } from "@/Modules/User";
import { toCurrency } from "@/Utils/utils";
import FileInfo from "@/Components/Text/FileInfo";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import BorderedContainer from "@/Components/Container/BorderedContainer";

type TPropsAssessment = {
    proposal: TDataProposalDetail;
    assessment: TDataAssessmentDetail;
    user: {
        info: TDataUser;
    };
};

const Show = (props: TPropsAssessment) => {
    const { proposal, assessment } = props;

    const handleCancel = () => {
        Inertia.get(`${Route.Proposals}/${proposal.id}`);
    };

    return (
        <>
            <Main title="Detail Assessment">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        { label: "Detail Assessment", href: null },
                    ]}
                >
                    <BorderedContainer
                        title="Form Assessment"
                        footerActions={[
                            <Row
                                justify="end"
                                style={{ padding: "0.5rem 1.5rem" }}
                            >
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Kembali
                                    </Button>
                                </Space>
                            </Row>,
                        ]}
                    >
                        <Row>
                            <Col span={24}>
                                <Row justify="space-between">
                                    <Col>
                                        <Title level={4}>
                                            {proposal.beneficiary_company_name}
                                        </Title>
                                    </Col>
                                    <Col
                                        style={{ display: "none" }}
                                        className="visible-lg"
                                    >
                                        <Typography.Text type="secondary">
                                            Status :
                                        </Typography.Text>

                                        <Tag
                                            color={
                                                statusProposalColors[
                                                    proposal.status_assessment ||
                                                        "Proses"
                                                ]
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {proposal.is_rejected
                                                ? EApprovalState.Rejected
                                                : `${
                                                      proposal.status_assessment ||
                                                      "Proses"
                                                  } ${toCapitalCase(
                                                      proposal.phase,
                                                  )}`}
                                        </Tag>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.875rem" }}
                                >
                                    <Col className="hidden-lg" span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Status
                                        </Typography.Text>
                                    </Col>
                                    <Col
                                        className="hidden-lg"
                                        span={15}
                                        lg={21}
                                    >
                                        <Tag
                                            color={
                                                statusProposalColors[
                                                    proposal.status_assessment ||
                                                        "Proses"
                                                ]
                                            }
                                        >
                                            {proposal.is_rejected
                                                ? EApprovalState.Rejected
                                                : `${
                                                      proposal.status_assessment ||
                                                      "Proses"
                                                  } ${toCapitalCase(
                                                      proposal.phase,
                                                  )}`}
                                        </Tag>
                                    </Col>
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Sektor
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {proposal.sector_name}
                                        </Typography.Text>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.5rem" }}
                                >
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Judul Proposal
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {proposal.title}
                                        </Typography.Text>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.5rem" }}
                                >
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Alamat
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {proposal.beneficiary_address}
                                        </Typography.Text>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.5rem" }}
                                >
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Anggaran Usulan
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {toCurrency(
                                                proposal.proposed_budget,
                                            )}
                                        </Typography.Text>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.5rem" }}
                                >
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Anggaran Disetujui
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {toCurrency(
                                                proposal.approved_budget,
                                            )}
                                        </Typography.Text>
                                    </Col>
                                </Row>

                                <Row style={{ marginTop: "0.5rem" }}>
                                    <Col span={24}>
                                        <Title level={5}>Penyerahan</Title>
                                    </Col>
                                </Row>
                                <Row
                                    style={{ marginTop: "0.5rem" }}
                                    gutter={24}
                                >
                                    <Col span={12}>
                                        <Typography.Text type="secondary">
                                            Tipe Penyerahan
                                        </Typography.Text>
                                        <div>
                                            {assessment.handover_type ===
                                            "Lumpsum"
                                                ? "Pembayaran Penuh"
                                                : assessment.handover_type}
                                        </div>
                                    </Col>
                                </Row>

                                {assessment.stage_percentage && (
                                    <Row style={{ marginTop: "0.5rem" }}>
                                        <Col span={24}>
                                            <Typography.Text type="secondary">
                                                Prosentase Tahapan
                                            </Typography.Text>
                                            {assessment.stage_percentage
                                                .split(",")
                                                .map((procentase, index) => (
                                                    <div key={index}>
                                                        <span
                                                            style={{
                                                                width: "25px",
                                                                display:
                                                                    "inline-block",
                                                            }}
                                                        >
                                                            {procentase}
                                                        </span>
                                                        %
                                                    </div>
                                                ))}
                                        </Col>
                                    </Row>
                                )}

                                <Row style={{ marginTop: "1.5rem" }}>
                                    <Col span={24}>
                                        <FileInfo
                                            isBoldLabel={true}
                                            label="Lampiran Final Assessment"
                                            title={
                                                assessment.attachments[0]
                                                    ?.upload_file
                                            }
                                            link={
                                                assessment.attachments[0]
                                                    ?.upload_file_url
                                            }
                                        />
                                    </Col>
                                </Row>

                                {assessment.status ===
                                    EProposalStatus.Rejected && (
                                    <div style={{ marginTop: "0.5rem" }}>
                                        <FileInfo
                                            isBoldLabel={true}
                                            label="Dokumen Penolakan"
                                            title={
                                                assessment.approvals[0]
                                                    ?.attachment?.upload_file
                                            }
                                            link={
                                                assessment.approvals[0]
                                                    ?.attachment
                                                    ?.upload_file_url
                                            }
                                        />
                                    </div>
                                )}
                            </Col>
                        </Row>
                    </BorderedContainer>
                </MainContent>
            </Main>
        </>
    );
};

export default Show;
