import Container from "@/Components/Container/Container";
import DistributionMemoCard from "@/Components/Detail/DistributionMemo/DistributionMemoCard";
import DistributionMemoHeader from "@/Components/Detail/DistributionMemo/DistributionMemoHeader";
import DistributionMemoProposalList from "@/Components/Detail/DistributionMemo/DistributionMemoProposalList";
import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    IPaginateResponse,
    LogActivity,
    TLogAttachment,
} from "@/Modules/Common";
import {
    TDataMemo,
    TProposalMemo,
    TStateMemo,
} from "@/Modules/DistributionMemo";
import { TUserInfo } from "@/Modules/User";
import { Card, Col, Row } from "antd";
import React from "react";

type TDataMemosProps = {
    memo: {
        data: TDataMemo;
    };
    user: TUserInfo;
    proposalMemo: IPaginateResponse<TProposalMemo>;
    stateMemo?: TStateMemo;
    logs: LogActivity[];
    attachmentLogs: TLogAttachment[];
};

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

const DetailPage = (props: TDataMemosProps): JSX.Element => {
    const { memo, proposalMemo, stateMemo, logs } = props;

    return (
        <Main
            title="Detail Memo Penyaluran"
            breadcrumbs={[
                {
                    label: "Daftar Memo penyaluran",
                    href: Route.DistributionMemo,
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

                        <DistributionMemoCard
                            memo={memo?.data}
                            stateMemo={stateMemo}
                        />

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

                            <LogActivityList logs={logs} />
                        </Card>
                        <Card
                            style={{
                                border: "0px",
                                minHeight: "21rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Log History File Memo"
                        >
                            <LoghistoryFile logs={props.attachmentLogs} />
                        </Card>
                    </Col>
                </Row>
            </Container>
        </Main>
    );
};

export default DetailPage;
