import { Main } from "@/Layouts/Main";
import React from "react";
import { Route } from "@/Enums/Route";
import { Button, Col, Row, Space, Tag, Typography } from "antd";
import Title from "antd/lib/typography/Title";
import {
    TDataProposalDetail,
    TDataFSA,
    EProposalStatus,
} from "@/Modules/Proposals";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Inertia } from "@inertiajs/inertia";
import { TDataUser } from "@/Modules/User";
import FileInfo from "@/Components/Text/FileInfo";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import BorderedContainer from "@/Components/Container/BorderedContainer";

type TPropsFsa = {
    download_template_fsa: string;
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
    fsa: TDataFSA;
    approval_state_options: SelectOption[];
    user: {
        info: TDataUser;
    };
};

const Show = (props: TPropsFsa) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { proposal, fsa } = props;

    const handleCancel = () => {
        Inertia.replace(`${Route.Proposals}/${proposal.id}`);
    };

    return (
        <>
            <Main title="Detail Form Screaning Awal (FSA)">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        {
                            label: "Detail Form Screaning Awal (FSA)",
                            href: null,
                        },
                    ]}
                >
                    <BorderedContainer
                        title="Form Screening Awal (FSA)"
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
                                                    proposal.status_fsa ||
                                                        "Proses"
                                                ]
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {proposal.is_rejected
                                                ? `Ditolak`
                                                : `${
                                                      proposal.status_fsa ||
                                                      "Proses"
                                                  } ${proposal.phase}`}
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
                                                    proposal.status_fsa ||
                                                        "Proses"
                                                ]
                                            }
                                        >
                                            {proposal.is_rejected
                                                ? `Ditolak`
                                                : `${
                                                      proposal.status_fsa ||
                                                      "Proses"
                                                  } ${proposal.phase}`}
                                        </Tag>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col
                                        span={24}
                                        style={{ marginBottom: "0.5rem" }}
                                    >
                                        <b>Sektor</b>
                                    </Col>
                                    <Col span={24}>{proposal.sector_name}</Col>
                                </Row>
                                <Row style={{ marginTop: "2rem" }}>
                                    <Col
                                        span={24}
                                        style={{ marginBottom: "0.5rem" }}
                                    >
                                        <b>Tahapan</b>
                                    </Col>
                                    <Col span={24}>{fsa.data.condition}</Col>
                                </Row>

                                <Row style={{ marginTop: "2rem" }}>
                                    <Col span={24}>
                                        <FileInfo
                                            isBoldLabel={true}
                                            label="Lampiran Final FSA"
                                            title={
                                                fsa.data.attachments[0]
                                                    ?.upload_file
                                            }
                                            link={
                                                fsa.data.attachments[0]
                                                    ?.upload_file_url
                                            }
                                        />
                                    </Col>
                                </Row>

                                {fsa.data.status ===
                                    EProposalStatus.Rejected && (
                                    <div style={{ marginTop: "2rem" }}>
                                        <FileInfo
                                            isBoldLabel={true}
                                            label="Dokumen Penolakan"
                                            title={
                                                fsa.data.approvals[0]
                                                    ?.attachment?.upload_file
                                            }
                                            link={
                                                fsa.data.approvals[0]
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
