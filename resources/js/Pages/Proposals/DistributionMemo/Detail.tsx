import LogActivityCard from "@/Components/Card/LogActivityCard";
import LogFileCard from "@/Components/Card/LogFileCard";
import LogReminderCard from "@/Components/Card/LogReminderCard";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import DistributionMemoCard from "@/Components/Detail/DistributionMemo/DistributionMemoCard";
import DistributionMemoHeader from "@/Components/Detail/DistributionMemo/DistributionMemoHeader";
import DistributionMemoProposalList from "@/Components/Detail/DistributionMemo/DistributionMemoProposalList";
import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    IPaginateResponse,
    LogActivity,
    LogReminder,
    TLogAttachment,
} from "@/Modules/Common";
import {
    TDataMemo,
    TProposalMemo,
    TStateMemo,
} from "@/Modules/DistributionMemo";
import { TUserInfo } from "@/Modules/User";
import { Col, Row } from "antd";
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
    reminder_logs: LogReminder[];
};

const DetailPage = (props: TDataMemosProps): JSX.Element => {
    const { memo, proposalMemo, stateMemo } = props;

    return (
        <Main title="Detail Memo Penyaluran">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Daftar Memo penyaluran",
                        href: Route.DistributionMemo,
                    },
                    {
                        label: "Detail Memo Penyaluran",
                        href: `${Route.DistributionMemo}/${memo?.data.id}`,
                    },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]}>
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
                            <LogActivityCard
                                title="Workflow / Log Masukan Memo"
                                height="22rem"
                                logs={props.logs}
                                style={{
                                    borderBottom: "0px",
                                    borderRadius: "2px 2px 0 0",
                                }}
                            />
                            <LogFileCard
                                title="Log History File Memo"
                                height="22rem"
                                logs={props.attachmentLogs}
                                style={{
                                    borderBottom: "0px",
                                    borderRadius: "2px 2px 0 0",
                                }}
                            />
                            <LogReminderCard
                                title="Log Reminder Memo"
                                logs={props.reminder_logs}
                                height="22rem"
                                style={{
                                    borderRadius: "0 0 2px 2px",
                                }}
                            />
                        </Col>
                    </Row>
                </Container>
            </MainContent>
        </Main>
    );
};

export default DetailPage;
