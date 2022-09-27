import Container from "@/Components/Container/Container";
import DistributionMemoCard from "@/Components/Detail/DistributionMemo/DistributionMemoCard";
import DistributionMemoHeader from "@/Components/Detail/DistributionMemo/DistributionMemoHeader";
import DistributionMemoProposalList from "@/Components/Detail/DistributionMemo/DistributionMemoProposalList";
import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { IPaginateResponse } from "@/Modules/Common";
import { TDataMemo, TProposalMemo, TStateMemo } from "@/Modules/DistributionMemo";
import { TUserInfo } from "@/Modules/User";
import { Card, Col, Row, Typography } from "antd";
import React from "react";

type TDataMemosProps = {
    memo: {
        data: TDataMemo;
    };
    user: TUserInfo;
    proposalMemo: IPaginateResponse<TProposalMemo>;
    stateMemo?: TStateMemo;
};

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

const DetailPage = (props: TDataMemosProps): JSX.Element => {
    const { memo, proposalMemo, stateMemo } = props;

    return (
        <Main
            title="Memo Penyaluran"
            breadcrumbs={[
                {
                    label: "Memo Penyaluran",
                    href: `${Route.DistributionMemo}`,
                },
                {
                    label: "Detail Memo Penyaluran",
                    href: `${Route.DistributionMemo}/${memo?.data?.id}`,
                },
            ]}
        >
            <Container>
                <Row gutter={[16, 24]} style={{ marginTop: "1rem" }}>
                    <Col span={18}>
                        <DistributionMemoHeader
                            memo={memo?.data}
                            permissions={
                                props.user?.info?.role?.permissions || []
                            }
                        />

                        <DistributionMemoCard memo={memo?.data} stateMemo={stateMemo} />

                        <DistributionMemoProposalList
                            proposalMemo={proposalMemo}
                        />

                        <DistributionMemoProposalRecap
                            proposalMemo={proposalMemo}
                        />
                    </Col>
                    <Col span={6}>
                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Workflow / Log Feedback Memo"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <Row gutter={5}>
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
                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Log History File Memo"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <Row gutter={5}>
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
    );
};

export default DetailPage;
