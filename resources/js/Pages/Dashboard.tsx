import BarHorizontalChart from "@/Components/Chart/BarHorizontal";
import DonutChart from "@/Components/Chart/Donut";
import PieChart from "@/Components/Chart/Pie";
import ProgressChart from "@/Components/Chart/Progress";
import { Col, Divider, List, Row, Space, Table, Typography } from "antd";
import React from "react";
import { generatePalette, toCurrency } from "@/Utils/utils";
import TinyCard from "@/Modules/Dashboard/Components/TinyCard";
import Card from "@/Modules/Dashboard/Components/Card";
import { FilterForm } from "@/Modules/Dashboard/Components";
import { Main } from "@/Layouts/Main";
import MainContent from "@/Components/Container/MainContent";
import GroupBarChart from "@/Components/Chart/GroupBar";
import HeaderTitle from "@/Components/Text/HeaderTitle";

interface IDistributionMemoCommitmentPercentageRow {
    region: string;
    commitment: number;
    percentage: number;
}

interface IChartData {
    budget_realization_percentage: number;
    total_program_realization: number;
    total_proposal: number;
    commitment_budget: {
        graphic_chart_1: {
            [key: string]: number;
        };
        graphic_chart_2: {
            [key: string]: number;
        };
        pie_chart_1: {
            used: string;
            unused: string;
        };
        pie_chart_2: {
            used: string;
            unused: string;
        };
    };
    distribution_memo_commitment_percentage: {
        [key: string]: number;
    };
    paid_proposal_by_province: {
        [key: string]: string;
    };
    paid_proposal_by_region: {
        [key: string]: string;
    };
    distribution_memo_commitment_percentage_table: {
        data: IDistributionMemoCommitmentPercentageRow[];
    };
    paid_proposal_by_stakeholder: {
        [key: string]: string;
    };
    proposal_progress_percentages: {
        [key: string]: number;
    };
}

type TDashboardProps = {
    chart: IChartData;
    permissions: string[];
};

const distributionMemoColumns = [
    {
        title: "Wilayah",
        dataIndex: "region",
    },
    {
        title: "Komitment (Rp)",
        dataIndex: "commitment",
        render: (value) => toCurrency(value),
    },
    {
        title: "Persentase (%)",
        dataIndex: "percentage",
        render: (value) => `${value}%`,
    },
];

const Dashboard = (props: TDashboardProps): JSX.Element => {
    const { chart, permissions } = props;

    return (
        <Main title="Dashboard">
            <MainContent>
                <Row gutter={[24, 24]}>
                    <Col span={24} lg={{ span: 24 }}>
                        <FilterForm permissions={permissions} />
                    </Col>
                    {chart?.total_proposal != null && (
                        <Col span={24} lg={{ span: 8 }}>
                            <TinyCard
                                data={chart.total_proposal}
                                title="Jumlah Proposal"
                                linkDetail="/proposals"
                                style={{
                                    background: "#DAE8EF",
                                }}
                                icon={
                                    <img src="images/contained-file-star-blue.svg" />
                                }
                            />
                        </Col>
                    )}
                    {chart?.total_program_realization != null && (
                        <Col span={24} lg={{ span: 8 }}>
                            <TinyCard
                                data={chart.total_program_realization}
                                title="Jumlah Realisasi Program"
                                linkDetail="/spm"
                                icon={
                                    <img src="images/contained-check-gray.svg" />
                                }
                            />
                        </Col>
                    )}
                    {chart?.budget_realization_percentage != null && (
                        <Col
                            span={24}
                            lg={{ span: 8 }}
                            style={{ height: "auto" }}
                        >
                            <TinyCard
                                data={`${chart.budget_realization_percentage}%`}
                                title="Presentase Realisasi Anggaran"
                                style={{
                                    height: "100%",
                                    background: "#F8E2E2",
                                }}
                                icon={
                                    <img src="images/contained-circle-split-red.svg" />
                                }
                            />
                        </Col>
                    )}
                    {chart?.proposal_progress_percentages != null && (
                        <Col span={24} lg={{ span: 24 }}>
                            <Card title="Rekap Progres Program">
                                <Row gutter={[0, 8]}>
                                    <Col span={24} lg={{ span: 8 }}>
                                        <Row>
                                            <Col span={24} lg={{ span: 24 }}>
                                                <DonutChart
                                                    data={Object.keys(
                                                        chart.proposal_progress_percentages,
                                                    ).map((key) => ({
                                                        type: key,
                                                        value: Number(
                                                            chart
                                                                .proposal_progress_percentages[
                                                                key
                                                            ],
                                                        ),
                                                    }))}
                                                    color={generatePalette(
                                                        Object.keys(
                                                            chart.proposal_progress_percentages,
                                                        ),
                                                    )}
                                                    angleField="value"
                                                    colorField="type"
                                                    height={172}
                                                    tooltip={{
                                                        formatter: (datum) => {
                                                            return {
                                                                name: datum.type,
                                                                value:
                                                                    datum.value +
                                                                    "%",
                                                            };
                                                        },
                                                    }}
                                                    label={false}
                                                />
                                            </Col>
                                            <Col
                                                span={24}
                                                lg={{ span: 24 }}
                                                style={{ textAlign: "center" }}
                                            >
                                                <Typography.Text>
                                                    Workflow Progres Program
                                                    Kegiatan
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                    </Col>
                                    <Col span={24} lg={{ span: 16 }}>
                                        <BarHorizontalChart
                                            data={Object.keys(
                                                chart.proposal_progress_percentages,
                                            ).map((key) => ({
                                                type: key,
                                                value: Number(
                                                    chart
                                                        .proposal_progress_percentages[
                                                        key
                                                    ],
                                                ),
                                            }))}
                                            color={(xField) => {
                                                const index = Object.keys(
                                                    chart.proposal_progress_percentages,
                                                ).findIndex(
                                                    (val) =>
                                                        xField.type === val,
                                                );
                                                return generatePalette(
                                                    Object.keys(
                                                        chart.proposal_progress_percentages,
                                                    ),
                                                )[index];
                                            }}
                                            xField="value"
                                            yField="type"
                                            xAxis={{
                                                max: 100,
                                                label: {
                                                    formatter(text) {
                                                        return `${text}%`;
                                                    },
                                                },
                                            }}
                                            height={216}
                                            tooltip={{
                                                formatter: (datum) => {
                                                    return {
                                                        name: datum.type,
                                                        value:
                                                            datum.value + "%",
                                                    };
                                                },
                                            }}
                                        />
                                    </Col>
                                </Row>
                            </Card>
                        </Col>
                    )}

                    {chart?.commitment_budget != null && (
                        <>
                            <Col span={24} lg={{ span: 12 }}>
                                <Card title="Presentase Anggaran Alokasi : Komitmen">
                                    <Row gutter={[0, 8]}>
                                        <Col span={24} lg={{ span: 12 }}>
                                            <Row>
                                                <Col
                                                    span={24}
                                                    lg={{ span: 24 }}
                                                >
                                                    <PieChart
                                                        data={[
                                                            {
                                                                type: "used",
                                                                value: Number(
                                                                    chart
                                                                        .commitment_budget
                                                                        .pie_chart_1
                                                                        .used,
                                                                ),
                                                            },
                                                            {
                                                                type: "unused",
                                                                value: Number(
                                                                    chart
                                                                        .commitment_budget
                                                                        .pie_chart_1
                                                                        .unused,
                                                                ),
                                                            },
                                                        ]}
                                                        color={[
                                                            "#007AA9",
                                                            "#1AA8E9",
                                                        ]}
                                                        meta={{
                                                            type: {
                                                                formatter: (
                                                                    value,
                                                                ) =>
                                                                    (value ===
                                                                        "used" &&
                                                                        "Terpakai") ||
                                                                    (value ===
                                                                        "unused" &&
                                                                        "Tidak Terpakai") ||
                                                                    value,
                                                            },
                                                        }}
                                                        angleField="value"
                                                        colorField="type"
                                                        label={{
                                                            type: "inner",
                                                            offset: "-50%",
                                                            content: "{value}%",
                                                            style: {
                                                                textAlign:
                                                                    "center",
                                                                fontSize: 10,
                                                            },
                                                        }}
                                                        tooltip={{
                                                            formatter: (
                                                                datum,
                                                            ) => {
                                                                return {
                                                                    name:
                                                                        (datum.type ===
                                                                            "used" &&
                                                                            "Terpakai") ||
                                                                        (datum.type ===
                                                                            "unused" &&
                                                                            "Tidak Terpakai") ||
                                                                        datum.type,
                                                                    value:
                                                                        datum.value +
                                                                        "%",
                                                                };
                                                            },
                                                        }}
                                                        height={140}
                                                        appendPadding={0}
                                                    />
                                                </Col>
                                                <Col
                                                    span={24}
                                                    lg={{ span: 24 }}
                                                >
                                                    <Row
                                                        gutter={24}
                                                        justify="center"
                                                    >
                                                        <Col>
                                                            <Space
                                                                direction="vertical"
                                                                align="center"
                                                            >
                                                                <Typography.Title
                                                                    level={3}
                                                                >
                                                                    {Number(
                                                                        chart
                                                                            .commitment_budget
                                                                            .pie_chart_1
                                                                            .unused,
                                                                    )}
                                                                    %
                                                                </Typography.Title>
                                                                <Typography.Text type="secondary">
                                                                    Alokasi
                                                                </Typography.Text>
                                                            </Space>
                                                        </Col>
                                                        <Col>
                                                            <Divider
                                                                type="vertical"
                                                                style={{
                                                                    height: 50,
                                                                }}
                                                            />
                                                        </Col>
                                                        <Col>
                                                            <Space
                                                                direction="vertical"
                                                                align="center"
                                                            >
                                                                <Typography.Title
                                                                    level={3}
                                                                >
                                                                    {Number(
                                                                        chart
                                                                            .commitment_budget
                                                                            .pie_chart_1
                                                                            .used,
                                                                    )}
                                                                    %
                                                                </Typography.Title>
                                                                <Typography.Text type="secondary">
                                                                    Komitmen
                                                                </Typography.Text>
                                                            </Space>
                                                        </Col>
                                                    </Row>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col span={24} lg={{ span: 12 }}>
                                            <BarHorizontalChart
                                                data={Object.keys(
                                                    chart.commitment_budget
                                                        .graphic_chart_1,
                                                ).map((key) => ({
                                                    type: key,
                                                    value: Number(
                                                        chart.commitment_budget
                                                            .graphic_chart_1[
                                                            key
                                                        ],
                                                    ),
                                                }))}
                                                color="#007AA9"
                                                xField="value"
                                                yField="type"
                                                xAxis={{
                                                    max: 100,
                                                    label: {
                                                        formatter(text) {
                                                            return `${text}%`;
                                                        },
                                                    },
                                                }}
                                                tooltip={{
                                                    formatter: (datum) => {
                                                        return {
                                                            name:
                                                                (datum.type ===
                                                                    "used" &&
                                                                    "Terpakai") ||
                                                                (datum.type ===
                                                                    "unused" &&
                                                                    "Tidak Terpakai") ||
                                                                datum.type,
                                                            value:
                                                                datum.value +
                                                                "%",
                                                        };
                                                    },
                                                }}
                                                height={216}
                                            />
                                        </Col>
                                    </Row>
                                </Card>
                            </Col>

                            <Col span={24} lg={{ span: 12 }}>
                                <Card title="Presentase Anggaran Komitmen : Realisasi">
                                    <Row gutter={[0, 8]}>
                                        <Col span={24} lg={{ span: 12 }}>
                                            <Row>
                                                <Col
                                                    span={24}
                                                    lg={{ span: 24 }}
                                                >
                                                    <PieChart
                                                        data={[
                                                            {
                                                                type: "used",
                                                                value: Number(
                                                                    chart
                                                                        .commitment_budget
                                                                        .pie_chart_2
                                                                        .used,
                                                                ),
                                                            },
                                                            {
                                                                type: "unused",
                                                                value: Number(
                                                                    chart
                                                                        .commitment_budget
                                                                        .pie_chart_2
                                                                        .unused,
                                                                ),
                                                            },
                                                        ]}
                                                        color={[
                                                            "#007AA9",
                                                            "#1AA8E9",
                                                        ]}
                                                        meta={{
                                                            type: {
                                                                formatter: (
                                                                    value,
                                                                ) =>
                                                                    (value ===
                                                                        "used" &&
                                                                        "Terpakai") ||
                                                                    (value ===
                                                                        "unused" &&
                                                                        "Tidak Terpakai") ||
                                                                    value,
                                                            },
                                                        }}
                                                        angleField="value"
                                                        colorField="type"
                                                        label={{
                                                            type: "inner",
                                                            offset: "-50%",
                                                            content: "{value}%",
                                                            style: {
                                                                textAlign:
                                                                    "center",
                                                                fontSize: 10,
                                                            },
                                                        }}
                                                        xAxis={{
                                                            max: 100,
                                                            label: {
                                                                formatter(
                                                                    text,
                                                                ) {
                                                                    return `${text}%`;
                                                                },
                                                            },
                                                        }}
                                                        tooltip={{
                                                            formatter: (
                                                                datum,
                                                            ) => {
                                                                return {
                                                                    name:
                                                                        (datum.type ===
                                                                            "used" &&
                                                                            "Terpakai") ||
                                                                        (datum.type ===
                                                                            "unused" &&
                                                                            "Tidak Terpakai") ||
                                                                        datum.type,
                                                                    value:
                                                                        datum.value +
                                                                        "%",
                                                                };
                                                            },
                                                        }}
                                                        height={140}
                                                        appendPadding={0}
                                                    />
                                                </Col>

                                                <Col
                                                    span={24}
                                                    lg={{ span: 24 }}
                                                >
                                                    <Row
                                                        gutter={24}
                                                        justify="center"
                                                    >
                                                        <Col>
                                                            <Space
                                                                direction="vertical"
                                                                align="center"
                                                            >
                                                                <Typography.Title
                                                                    level={3}
                                                                >
                                                                    {Number(
                                                                        chart
                                                                            .commitment_budget
                                                                            .pie_chart_2
                                                                            .unused,
                                                                    )}
                                                                    %
                                                                </Typography.Title>
                                                                <Typography.Text type="secondary">
                                                                    Komitmen
                                                                </Typography.Text>
                                                            </Space>
                                                        </Col>
                                                        <Col>
                                                            <Divider
                                                                type="vertical"
                                                                style={{
                                                                    height: 50,
                                                                }}
                                                            />
                                                        </Col>
                                                        <Col>
                                                            <Space
                                                                direction="vertical"
                                                                align="center"
                                                            >
                                                                <Typography.Title
                                                                    level={3}
                                                                >
                                                                    {Number(
                                                                        chart
                                                                            .commitment_budget
                                                                            .pie_chart_2
                                                                            .used,
                                                                    )}
                                                                    %
                                                                </Typography.Title>
                                                                <Typography.Text type="secondary">
                                                                    Realisasi
                                                                </Typography.Text>
                                                            </Space>
                                                        </Col>
                                                    </Row>
                                                </Col>
                                            </Row>
                                        </Col>

                                        <Col span={24} lg={{ span: 12 }}>
                                            <BarHorizontalChart
                                                data={Object.keys(
                                                    chart.commitment_budget
                                                        .graphic_chart_2,
                                                ).map((key) => ({
                                                    type: key,
                                                    value: Number(
                                                        chart.commitment_budget
                                                            .graphic_chart_2[
                                                            key
                                                        ],
                                                    ),
                                                }))}
                                                color="#007AA9"
                                                xField="value"
                                                yField="type"
                                                xAxis={{
                                                    max: 100,
                                                    label: {
                                                        formatter(text) {
                                                            return `${text}%`;
                                                        },
                                                    },
                                                }}
                                                tooltip={{
                                                    formatter: (datum) => {
                                                        return {
                                                            name:
                                                                (datum.type ===
                                                                    "used" &&
                                                                    "Terpakai") ||
                                                                (datum.type ===
                                                                    "unused" &&
                                                                    "Tidak Terpakai") ||
                                                                datum.type,
                                                            value:
                                                                datum.value +
                                                                "%",
                                                        };
                                                    },
                                                }}
                                                height={216}
                                            />
                                        </Col>
                                    </Row>
                                </Card>
                            </Col>
                        </>
                    )}
                    {chart?.paid_proposal_by_stakeholder != null && (
                        <Col span={24} lg={{ span: 16 }}>
                            <Card title="Program Berdasarkan Stakeholder">
                                <Row gutter={[0, 8]}>
                                    <Col
                                        span={24}
                                        lg={{ span: 8 }}
                                        style={{ height: "216px" }}
                                    >
                                        <Row>
                                            <Col span={24} lg={{ span: 24 }}>
                                                <DonutChart
                                                    data={Object.keys(
                                                        chart.paid_proposal_by_stakeholder,
                                                    ).map((key) => ({
                                                        type: key,
                                                        value: Number(
                                                            chart
                                                                .paid_proposal_by_stakeholder[
                                                                key
                                                            ],
                                                        ),
                                                    }))}
                                                    color={generatePalette(
                                                        Object.keys(
                                                            chart.paid_proposal_by_stakeholder,
                                                        ),
                                                    )}
                                                    tooltip={{
                                                        formatter: (datum) => {
                                                            return {
                                                                name: datum.type,
                                                                value:
                                                                    datum.value +
                                                                    "%",
                                                            };
                                                        },
                                                    }}
                                                    angleField="value"
                                                    colorField="type"
                                                    height={172}
                                                    label={false}
                                                />
                                            </Col>
                                            <Col
                                                span={24}
                                                lg={{ span: 24 }}
                                                style={{
                                                    textAlign: "center",
                                                }}
                                            >
                                                <Typography.Text>
                                                    Presentase Jumlah Program
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                    </Col>
                                    <Col span={24} lg={{ span: 16 }}>
                                        <div style={{ height: "216px" }}>
                                            <BarHorizontalChart
                                                data={Object.keys(
                                                    chart.paid_proposal_by_stakeholder,
                                                ).map((key) => ({
                                                    type: key,
                                                    value: Number(
                                                        chart
                                                            .paid_proposal_by_stakeholder[
                                                            key
                                                        ],
                                                    ),
                                                }))}
                                                pattern={(row) => {
                                                    const index = Object.keys(
                                                        chart.paid_proposal_by_stakeholder,
                                                    ).findIndex(
                                                        (val) =>
                                                            row.type === val,
                                                    );

                                                    return {
                                                        type: "square",
                                                        cfg: {
                                                            backgroundColor:
                                                                generatePalette(
                                                                    Object.keys(
                                                                        chart.paid_proposal_by_stakeholder,
                                                                    ),
                                                                )[index],
                                                            size: 0,
                                                        },
                                                    };
                                                }}
                                                legend={false}
                                                xField="value"
                                                yField="type"
                                                xAxis={{
                                                    max: 100,
                                                    label: {
                                                        formatter(text) {
                                                            return `${text}%`;
                                                        },
                                                    },
                                                }}
                                                tooltip={{
                                                    formatter: (datum) => {
                                                        return {
                                                            name: datum.type,
                                                            value:
                                                                datum.value +
                                                                "%",
                                                        };
                                                    },
                                                    customItems: (
                                                        originalItems,
                                                    ) => {
                                                        const index =
                                                            Object.keys(
                                                                chart.paid_proposal_by_stakeholder,
                                                            ).findIndex(
                                                                (val) =>
                                                                    originalItems[0]
                                                                        ?.data
                                                                        ?.type ===
                                                                    val,
                                                            );

                                                        return [
                                                            {
                                                                ...originalItems[0],
                                                                color: generatePalette(
                                                                    Object.keys(
                                                                        chart.paid_proposal_by_stakeholder,
                                                                    ),
                                                                )[index],
                                                            },
                                                        ];
                                                    },
                                                }}
                                                scrollbar={{ type: "vertical" }}
                                            />
                                        </div>
                                    </Col>
                                </Row>
                            </Card>
                        </Col>
                    )}
                    {chart?.paid_proposal_by_region != null && (
                        <Col
                            span={24}
                            lg={{ span: 8 }}
                            style={{ height: "auto" }}
                        >
                            <Card title="Anggaran Per Wilayah">
                                <div
                                    style={{
                                        height: "216px",
                                        overflowY: "auto",
                                        margin: "0 -8px",
                                        padding: "0 8px",
                                    }}
                                >
                                    <List
                                        grid={{
                                            gutter: 16,
                                            column: 1,
                                        }}
                                        dataSource={Object.keys(
                                            chart.paid_proposal_by_region,
                                        ).map((key) => ({
                                            title: key,
                                            percentage: Number(
                                                chart.paid_proposal_by_region[
                                                    key
                                                ],
                                            ),
                                        }))}
                                        renderItem={(item, i) => (
                                            <List.Item>
                                                <Space
                                                    direction="vertical"
                                                    style={{ width: "100%" }}
                                                >
                                                    <Row justify="space-between">
                                                        <Col>
                                                            <Typography.Title
                                                                level={5}
                                                                style={{
                                                                    marginBottom:
                                                                        "0px",
                                                                }}
                                                            >
                                                                {item.title}
                                                            </Typography.Title>
                                                        </Col>
                                                        <Col>
                                                            <Typography.Text
                                                                type="secondary"
                                                                style={{
                                                                    marginBottom:
                                                                        "0px",
                                                                }}
                                                            >
                                                                {Number(
                                                                    item.percentage,
                                                                ).toFixed(1)}
                                                                %
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>
                                                    <ProgressChart
                                                        percent={
                                                            item.percentage /
                                                            100
                                                        }
                                                        color={[
                                                            generatePalette(
                                                                Object.keys(
                                                                    chart.paid_proposal_by_region,
                                                                ),
                                                            )[i],
                                                            "#E8EDF3",
                                                        ]}
                                                        autoFit
                                                    />
                                                </Space>
                                            </List.Item>
                                        )}
                                        style={{ height: "216px" }}
                                    />
                                </div>
                            </Card>
                        </Col>
                    )}
                    <Col span={24} lg={{ span: 24 }}>
                        <Card title="Sebaran Wilayah Bantuan">
                            <Row gutter={[0, 8]}>
                                <Col
                                    span={24}
                                    lg={{ span: 24 }}
                                    style={{
                                        height: "426px",
                                    }}
                                >
                                    <Row
                                        justify="center"
                                        style={{ textAlign: "center" }}
                                    >
                                        <Col span={24} lg={{ span: 24 }}>
                                            <HeaderTitle
                                                title="PERBANDINGAN ANGGARAN (NON-SMI
                                                BERBAGI & DBUN)"
                                            />
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col
                                            span={24}
                                            lg={{ span: 24 }}
                                            style={{
                                                textAlign: "center",
                                                display: "flex",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <GroupBarChart
                                                data={[
                                                    {
                                                        label: "Bencana Alam",
                                                        type: "Anggaran",
                                                        value: 1800,
                                                    },
                                                    {
                                                        label: "Bencana Alam",
                                                        type: "Komitmen",
                                                        value: 1260,
                                                    },
                                                    {
                                                        label: "Pendidikan dan/atau pelatihan",
                                                        type: "Anggaran",
                                                        value: 1800,
                                                    },
                                                    {
                                                        label: "Pendidikan dan/atau pelatihan",
                                                        type: "Komitmen",
                                                        value: 1300,
                                                    },
                                                    {
                                                        label: "Peningkatan Kesehatan",
                                                        type: "Anggaran",
                                                        value: 950,
                                                    },
                                                    {
                                                        label: "Peningkatan Kesehatan",
                                                        type: "Komitmen",
                                                        value: 900,
                                                    },
                                                    {
                                                        label: "Pengembangan Prasarana dan/atau Sarana Umum",
                                                        type: "Anggaran",
                                                        value: 1500,
                                                    },
                                                    {
                                                        label: "Pengembangan Prasarana dan/atau Sarana Umum",
                                                        type: "Komitmen",
                                                        value: 2390,
                                                    },
                                                    {
                                                        label: "Sarana Ibadah",
                                                        type: "Anggaran",
                                                        value: 1170,
                                                    },
                                                    {
                                                        label: "Sarana Ibadah",
                                                        type: "Komitmen",
                                                        value: 3100,
                                                    },
                                                    {
                                                        label: "Pengentasan Kemiskinan",
                                                        type: "Anggaran",
                                                        value: 2170,
                                                    },
                                                    {
                                                        label: "Pengentasan Kemiskinan",
                                                        type: "Komitmen",
                                                        value: 2100,
                                                    },
                                                    {
                                                        label: "Sund.",
                                                        type: "Anggaran",
                                                        value: 4170,
                                                    },
                                                    {
                                                        label: "Sund.",
                                                        type: "Komitmen",
                                                        value: 1100,
                                                    },
                                                    {
                                                        label: "Okelah.",
                                                        type: "Anggaran",
                                                        value: 1270,
                                                    },
                                                    {
                                                        label: "Okelah.",
                                                        type: "Komitmen",
                                                        value: 1400,
                                                    },
                                                ]}
                                                isGroup={true}
                                                xField={"value"}
                                                yField={"label"}
                                                seriesField={"type"}
                                                height={356}
                                                color={["#4287f5", "#f78411"]}
                                                legend={{
                                                    position: "top-left",
                                                }}
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
};

export default Dashboard;
