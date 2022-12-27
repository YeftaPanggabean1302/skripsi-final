import LogCollapse from "@/Components/Collapse/LogCollapse";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import DistributionMemoCard from "@/Components/Detail/DistributionMemo/DistributionMemoCard";
import DistributionMemoHeader from "@/Components/Detail/DistributionMemo/DistributionMemoHeader";
import DistributionMemoProposalList from "@/Components/Detail/DistributionMemo/DistributionMemoProposalList";
import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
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
import { Col, Row, Space } from "antd";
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
                <Row gutter={[16, 24]}>
                    <Col span={24}>
                        <Space
                            direction="vertical"
                            size="large"
                            style={{ width: "100%" }}
                        >
                            <Space
                                direction="vertical"
                                size={16}
                                style={{ width: "100%" }}
                            >
                                <DistributionMemoHeader
                                    memo={memo?.data}
                                    permissions={
                                        props.user?.info?.role?.permissions ||
                                        []
                                    }
                                />

                                <DistributionMemoCard
                                    memo={memo?.data}
                                    stateMemo={stateMemo}
                                />
                            </Space>
                            <BorderedContainer
                                type="inner"
                                title="Daftar Proposal (Status Approve Proposal)"
                                bodyStyle={{
                                    padding: "0",
                                }}
                            >
                                <DistributionMemoProposalList
                                    proposalMemo={proposalMemo}
                                />
                            </BorderedContainer>

                            <BorderedContainer
                                type="inner"
                                bodyStyle={{
                                    padding: "0",
                                }}
                                title="Daftar Proposal (Status Approve Proposal)"
                            >
                                <DistributionMemoProposalRecap
                                    proposalMemo={proposalMemo}
                                />
                            </BorderedContainer>
                        </Space>
                    </Col>
                </Row>
            </MainContent>
            <LogSidebar>
                <LogCollapse>
                    <LogCollapse.Panel
                        header="Workflow / Log Masukan Memo"
                        key="1"
                    >
                        <LogActivityList logs={props.logs} />
                    </LogCollapse.Panel>
                </LogCollapse>
                <LogCollapse>
                    <LogCollapse.Panel header="Log History File Memo" key="2">
                        <LoghistoryFile logs={props.attachmentLogs} />
                    </LogCollapse.Panel>
                </LogCollapse>
                <LogCollapse>
                    <LogCollapse.Panel header="Log Reminder Memo" key="3">
                        <LogReminderList logs={props.reminder_logs} />
                    </LogCollapse.Panel>
                </LogCollapse>
            </LogSidebar>
        </Main>
    );
};

export default DetailPage;
