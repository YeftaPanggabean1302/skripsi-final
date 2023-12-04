import { Main } from "@/Layouts/Main";
import React from "react";
import { Route } from "@/Enums/Route";
import { Button, Col, Row, Space, Tag, Typography } from "antd";
import Title from "antd/lib/typography/Title";
import {
    TDataProposalDetail,
    TDataSurvey,
    EProposalStatus,
} from "@/Modules/Proposals";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Inertia } from "@inertiajs/inertia";
import { TDataUser } from "@/Modules/User";
import { toCapitalCase } from "@/Utils/string";
import FileInfo from "@/Components/Text/FileInfo";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import BorderedContainer from "@/Components/Container/BorderedContainer";

type TPropsSurvey = {
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
    survey: TDataSurvey;
    user: {
        info: TDataUser;
    };
};

const Show = (props: TPropsSurvey) => {
    const { proposal, survey } = props;

    const handleCancel = () => {
        Inertia.replace(`${Route.Proposals}/${proposal.id}`);
    };

    return (
        <>
            <Main title="Detail Survey">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        { label: "Detail Survey", href: null },
                    ]}
                >
                    <BorderedContainer
                        title="Form Survey"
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
                                                    proposal.status_survey ||
                                                        "Proses"
                                                ]
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {proposal.is_rejected
                                                ? EProposalStatus.Rejected
                                                : `${
                                                      proposal.status_survey ||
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
                                                    proposal.status_survey ||
                                                        "Proses"
                                                ]
                                            }
                                        >
                                            {proposal.is_rejected
                                                ? EProposalStatus.Rejected
                                                : `${
                                                      proposal.status_survey ||
                                                      "Proses"
                                                  } ${toCapitalCase(
                                                      proposal.phase,
                                                  )}`}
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
                                    <Col span={24}>{survey.data.condition}</Col>
                                </Row>

                                <Row style={{ marginTop: "2rem" }}>
                                    <Col span={24}>
                                        <FileInfo
                                            isBoldLabel={true}
                                            label="Lampiran Survey"
                                            title={
                                                survey.data.attachments[0]
                                                    ?.upload_file
                                            }
                                            link={
                                                survey.data.attachments[0]
                                                    ?.upload_file_url
                                            }
                                        />
                                    </Col>
                                </Row>

                                <Row style={{ marginTop: "2rem" }}>
                                    <FileInfo
                                        isBoldLabel={true}
                                        label="Lampiran Survey"
                                        title={
                                            survey.data.approvals[0]?.attachment
                                                ?.upload_file
                                        }
                                        link={
                                            survey.data.approvals[0]?.attachment
                                                ?.upload_file_url
                                        }
                                    />
                                </Row>
                            </Col>
                        </Row>
                    </BorderedContainer>
                </MainContent>
            </Main>
        </>
    );
};

export default Show;
