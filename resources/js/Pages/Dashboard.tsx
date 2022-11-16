import BarHorizontalChart from "@/Components/Chart/BarHorizontal";
import DonutChart from "@/Components/Chart/Donut";
import PieChart from "@/Components/Chart/Pie";
import ProgressChart from "@/Components/Chart/Progress";
import { interpolateRainbow, schemePaired } from "d3-scale-chromatic";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Card,
    Checkbox,
    Col,
    DatePicker,
    Divider,
    Dropdown,
    Form,
    List,
    Row,
    Select,
    Space,
    Tooltip,
    Typography,
} from "antd";
import moment from "moment";
import React from "react";
import { Main } from "../Layouts/Main";
import { PaletteCategory10 } from "@/Utils/utils";
import { CalendarOutlined, DownOutlined } from "@ant-design/icons";

interface IDashboardProps {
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
    paid_proposal_by_province: {
        [key: string]: string;
    };
    paid_proposal_by_stakeholder: {
        [key: string]: string;
    };
    proposal_progress_percentages: {
        [key: string]: number;
    };
}

const generatePalete = (arr: string[]): string[] => {
    let colors = [];
    if (arr.length <= PaletteCategory10.length) {
        colors = arr.map((e, i) => PaletteCategory10[i]);
    } else if (schemePaired[arr.length]) {
        colors = arr.map((e, i) => schemePaired[arr.length][i]);
    } else {
        colors = arr.map((e, i) => interpolateRainbow(i / arr.length));
    }
    colors.length = arr.length;
    return colors;
};

const Dashboard = (props: IDashboardProps): JSX.Element => {
    return (
        <Main title="Dashboard">
            <Row gutter={[24, 24]}>
                <Col span={24}>
                    <FilterForm />
                </Col>
                {props?.total_proposal !== null && (
                    <Col span={8}>
                        <TinyCard
                            data={props.total_proposal}
                            title="Jumlah Proposal"
                            linkDetail="/proposals"
                        />
                    </Col>
                )}
                {props?.total_program_realization !== null && (
                    <Col span={8}>
                        <TinyCard
                            data={props.total_program_realization}
                            title="Jumlah Realisasi Program"
                            linkDetail="/spm"
                        />
                    </Col>
                )}
                {props?.budget_realization_percentage !== null && (
                    <Col span={8} style={{ height: "auto" }}>
                        <TinyCard
                            data={`${props.budget_realization_percentage}%`}
                            title="Presentase Realisasi Anggaran"
                            style={{
                                height: "100%",
                            }}
                        />
                    </Col>
                )}
                {props?.proposal_progress_percentages !== null && (
                    <Col span={24}>
                        <MenuCard title="Rekap Progres Program">
                            <Row gutter={24} style={{ height: "216px" }}>
                                <Col span={8}>
                                    <Row>
                                        <Col span={24}>
                                            <DonutChart
                                                data={Object.keys(
                                                    props.proposal_progress_percentages,
                                                ).map((key) => ({
                                                    type: key,
                                                    value: Number(
                                                        props
                                                            .proposal_progress_percentages[
                                                            key
                                                        ],
                                                    ),
                                                }))}
                                                color={generatePalete(
                                                    Object.keys(
                                                        props.proposal_progress_percentages,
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
                                            style={{ textAlign: "center" }}
                                        >
                                            <Typography.Text>
                                                Workflow Progres Program
                                                Kegiatan
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                </Col>
                                <Col span={16}>
                                    <BarHorizontalChart
                                        data={Object.keys(
                                            props.proposal_progress_percentages,
                                        ).map((key) => ({
                                            type: key,
                                            value: Number(
                                                props
                                                    .proposal_progress_percentages[
                                                    key
                                                ],
                                            ),
                                        }))}
                                        color={(xField) => {
                                            const index = Object.keys(
                                                props.proposal_progress_percentages,
                                            ).findIndex(
                                                (val) => xField.type === val,
                                            );
                                            return generatePalete(
                                                Object.keys(
                                                    props.proposal_progress_percentages,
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
                                                    value: datum.value + "%",
                                                };
                                            },
                                        }}
                                    />
                                </Col>
                            </Row>
                        </MenuCard>
                    </Col>
                )}

                {props?.commitment_budget !== null && (
                    <>
                        <Col span={12}>
                            <MenuCard title="Presentase Anggaran Alokasi : Komitmen">
                                <Row>
                                    <Col span={12} style={{ height: "216px" }}>
                                        <Row>
                                            <Col span={24}>
                                                <PieChart
                                                    data={[
                                                        {
                                                            type: "used",
                                                            value: Number(
                                                                props
                                                                    .commitment_budget
                                                                    .pie_chart_1
                                                                    .used,
                                                            ),
                                                        },
                                                        {
                                                            type: "unused",
                                                            value: Number(
                                                                props
                                                                    .commitment_budget
                                                                    .pie_chart_1
                                                                    .unused,
                                                            ),
                                                        },
                                                    ]}
                                                    color={generatePalete([
                                                        "used",
                                                        "unused",
                                                    ])}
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
                                                            textAlign: "center",
                                                            fontSize: 10,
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
                                                    height={140}
                                                    appendPadding={0}
                                                />
                                            </Col>
                                            <Col span={24}>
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
                                                                    props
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
                                                                    props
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
                                    <Col span={12}>
                                        <BarHorizontalChart
                                            data={Object.keys(
                                                props.commitment_budget
                                                    .graphic_chart_1,
                                            ).map((key) => ({
                                                type: key,
                                                value: Number(
                                                    props.commitment_budget
                                                        .graphic_chart_1[key],
                                                ),
                                            }))}
                                            color={
                                                generatePalete([
                                                    "used",
                                                    "unused",
                                                ])[0]
                                            }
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
                                                            datum.value + "%",
                                                    };
                                                },
                                            }}
                                            height={216}
                                        />
                                    </Col>
                                </Row>
                            </MenuCard>
                        </Col>

                        <Col span={12}>
                            <MenuCard title="Presentase Anggaran Komitmen : Realisasi">
                                <Row>
                                    <Col span={12} style={{ width: "216px" }}>
                                        <Row>
                                            <Col span={24}>
                                                <PieChart
                                                    data={[
                                                        {
                                                            type: "used",
                                                            value: Number(
                                                                props
                                                                    .commitment_budget
                                                                    .pie_chart_2
                                                                    .used,
                                                            ),
                                                        },
                                                        {
                                                            type: "unused",
                                                            value: Number(
                                                                props
                                                                    .commitment_budget
                                                                    .pie_chart_2
                                                                    .unused,
                                                            ),
                                                        },
                                                    ]}
                                                    color={generatePalete([
                                                        "used",
                                                        "unused",
                                                    ])}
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
                                                            textAlign: "center",
                                                            fontSize: 10,
                                                        },
                                                    }}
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
                                                    height={140}
                                                    appendPadding={0}
                                                />
                                            </Col>

                                            <Col span={24}>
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
                                                                    props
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
                                                                    props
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

                                    <Col span={12}>
                                        <BarHorizontalChart
                                            data={Object.keys(
                                                props.commitment_budget
                                                    .graphic_chart_2,
                                            ).map((key) => ({
                                                type: key,
                                                value: Number(
                                                    props.commitment_budget
                                                        .graphic_chart_2[key],
                                                ),
                                            }))}
                                            color={
                                                generatePalete([
                                                    "used",
                                                    "unused",
                                                ])[0]
                                            }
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
                                                            datum.value + "%",
                                                    };
                                                },
                                            }}
                                            height={216}
                                        />
                                    </Col>
                                </Row>
                            </MenuCard>
                        </Col>
                    </>
                )}
                {props?.paid_proposal_by_stakeholder !== null && (
                    <Col span={16}>
                        <MenuCard title="Program Berdasarkan Stakeholder">
                            <Row gutter={24}>
                                <Col span={8} style={{ height: "216px" }}>
                                    <Row>
                                        <Col span={24}>
                                            <DonutChart
                                                data={Object.keys(
                                                    props.paid_proposal_by_stakeholder,
                                                ).map((key) => ({
                                                    type: key,
                                                    value: Number(
                                                        props
                                                            .paid_proposal_by_stakeholder[
                                                            key
                                                        ],
                                                    ),
                                                }))}
                                                color={generatePalete(
                                                    Object.keys(
                                                        props.paid_proposal_by_stakeholder,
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
                                <Col span={16}>
                                    <div style={{ height: "216px" }}>
                                        <BarHorizontalChart
                                            data={Object.keys(
                                                props.paid_proposal_by_stakeholder,
                                            ).map((key) => ({
                                                type: key,
                                                value: Number(
                                                    props
                                                        .paid_proposal_by_stakeholder[
                                                        key
                                                    ],
                                                ),
                                            }))}
                                            pattern={(row) => {
                                                const index = Object.keys(
                                                    props.paid_proposal_by_stakeholder,
                                                ).findIndex(
                                                    (val) => row.type === val,
                                                );

                                                return {
                                                    type: "square",
                                                    cfg: {
                                                        backgroundColor:
                                                            generatePalete(
                                                                Object.keys(
                                                                    props.paid_proposal_by_stakeholder,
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
                                                            datum.value + "%",
                                                    };
                                                },
                                                customItems: (
                                                    originalItems,
                                                ) => {
                                                    const index = Object.keys(
                                                        props.paid_proposal_by_stakeholder,
                                                    ).findIndex(
                                                        (val) =>
                                                            originalItems[0]
                                                                ?.data?.type ===
                                                            val,
                                                    );

                                                    return [
                                                        {
                                                            ...originalItems[0],
                                                            color: generatePalete(
                                                                Object.keys(
                                                                    props.paid_proposal_by_stakeholder,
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
                        </MenuCard>
                    </Col>
                )}
                {props?.paid_proposal_by_province !== null && (
                    <Col span={8} style={{ height: "auto" }}>
                        <MenuCard title="Anggaran Per Wilayah">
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
                                        props.paid_proposal_by_province,
                                    ).map((key) => ({
                                        title: key,
                                        percentage: Number(
                                            props.paid_proposal_by_province[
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
                                                        item.percentage / 100
                                                    }
                                                    color={[
                                                        generatePalete(
                                                            Object.keys(
                                                                props.paid_proposal_by_province,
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
                        </MenuCard>
                    </Col>
                )}
            </Row>
        </Main>
    );
};

const FilterForm = () => {
    const [form] = Form.useForm();

    const queryParams = new URLSearchParams(window.location.search);

    const triwulanSubPeriods = ["Q1", "Q2", "Q3", "Q4"];

    const handleFilter = (data) => {
        Inertia.visit(window.location.href, {
            data: data,
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <Form
            form={form}
            layout="vertical"
            initialValues={{
                year: moment(queryParams.get("year") || new Date()),
                subPeriod: queryParams.get("sub_period"),
                activeChart: queryParams.get("active_chart")?.split(","),
            }}
        >
            <Row justify="space-between">
                <Col>
                    <Space size={27}>
                        <Form.Item
                            name="year"
                            label={
                                <Typography.Text
                                    style={{
                                        color: "#01058A",
                                        fontWeight: 500,
                                    }}
                                >
                                    Tahun
                                </Typography.Text>
                            }
                            style={{
                                width: "232px",
                            }}
                        >
                            <label>
                                <div style={{ position: "relative" }}>
                                    <div
                                        style={{
                                            position: "absolute",
                                            width: "46px",
                                            zIndex: 1,
                                        }}
                                    >
                                        <CalendarOutlined
                                            style={{
                                                fontSize: "20px",
                                                color: "#01058A",
                                                padding: "10px 12px 10px 14px",
                                            }}
                                        />
                                    </div>

                                    <DatePicker
                                        suffixIcon={
                                            <DownOutlined
                                                style={{ fontSize: "12px" }}
                                            />
                                        }
                                        style={{
                                            width: "100%",
                                        }}
                                        className="prefix-padding input-ghost"
                                        picker="year"
                                        allowClear={false}
                                        onChange={(value) =>
                                            handleFilter({ year: value.year() })
                                        }
                                    />
                                </div>
                            </label>
                        </Form.Item>
                        <Form.Item
                            name="subPeriod"
                            label={
                                <Typography.Text
                                    style={{
                                        color: "#01058A",
                                        fontWeight: 500,
                                    }}
                                >
                                    Sub Periode
                                </Typography.Text>
                            }
                            style={{
                                width: "232px",
                            }}
                        >
                            <label>
                                <div style={{ position: "relative" }}>
                                    <div
                                        style={{
                                            position: "absolute",
                                            width: "46px",
                                            zIndex: 1,
                                        }}
                                    >
                                        <CalendarOutlined
                                            style={{
                                                fontSize: "20px",
                                                color: "#01058A",
                                                padding: "10px 12px 10px 14px",
                                            }}
                                        />
                                    </div>

                                    <Select
                                        options={triwulanSubPeriods.map(
                                            (period) => ({
                                                label: period,
                                                value: period,
                                            }),
                                        )}
                                        onChange={(value) =>
                                            handleFilter({ sub_period: value })
                                        }
                                        style={{
                                            width: "100%",
                                        }}
                                        className="prefix-padding input-ghost"
                                        placeholder="Pilih sub periode"
                                        allowClear={true}
                                    />
                                </div>
                            </label>
                        </Form.Item>
                    </Space>
                </Col>
                <Col>
                    <Form.Item name="activeChart" label=" ">
                        <Dropdown
                            trigger={["click"]}
                            overlay={
                                <Card size="small">
                                    <Row justify="space-between" align="middle">
                                        <Typography.Text
                                            type="secondary"
                                            strong
                                        >
                                            Konten Dashboard
                                        </Typography.Text>
                                    </Row>
                                    <Form.Item name="activeChart">
                                        <Checkbox.Group
                                            onChange={(values) =>
                                                handleFilter({
                                                    active_chart:
                                                        values.join(","),
                                                })
                                            }
                                        >
                                            <Row
                                                gutter={[0, 4]}
                                                style={{ width: "300px" }}
                                            >
                                                <Col span={24}>
                                                    <Checkbox value="total_proposal">
                                                        Jumlah Proposal
                                                    </Checkbox>
                                                </Col>
                                                <Col span={24}>
                                                    <Checkbox value="total_program_realization">
                                                        Jumlah Realisasi Program
                                                    </Checkbox>
                                                </Col>
                                                <Col span={24}>
                                                    <Checkbox value="budget_realization_percentage">
                                                        Presentase Realisasi
                                                        Anggaran
                                                    </Checkbox>
                                                </Col>
                                                <Col span={24}>
                                                    <Checkbox value="proposal_progress_percentages">
                                                        Rekap Progres Program
                                                    </Checkbox>
                                                </Col>
                                                <Col span={24}>
                                                    <Checkbox value="commitment_budget">
                                                        Anggaran
                                                    </Checkbox>
                                                </Col>
                                                <Col span={24}>
                                                    <Checkbox value="paid_proposal_by_stakeholder">
                                                        Program Berdasarkan
                                                        Stakeholder
                                                    </Checkbox>
                                                </Col>
                                                <Col span={24}>
                                                    <Checkbox value="paid_proposal_by_province">
                                                        Anggaran Per Wilayah
                                                    </Checkbox>
                                                </Col>
                                            </Row>
                                        </Checkbox.Group>
                                    </Form.Item>
                                </Card>
                            }
                        >
                            <Button
                                size="large"
                                icon={
                                    <React.Fragment>
                                        <img
                                            src="/images/filter-icon.svg"
                                            style={{
                                                height: "24px",
                                                width: "24px",
                                                margin: "-1px 4px -1px 0",
                                            }}
                                        />
                                    </React.Fragment>
                                }
                            >
                                <span style={{ width: "67px" }}>Filter</span>
                            </Button>
                        </Dropdown>
                    </Form.Item>
                </Col>
            </Row>
        </Form>
    );
};

interface ITinyCardProps {
    title: string;
    linkDetail?: string;
    data: number | string;
    style?: React.CSSProperties;
}

const TinyCard = ({ title, linkDetail, data, style }: ITinyCardProps) => (
    <Card style={style}>
        <Row justify="space-between" align="middle">
            <Col>
                <Typography.Text type="secondary">{title}</Typography.Text>
            </Col>
        </Row>

        <Row justify="space-between" align="middle">
            <Col>
                <Typography.Title
                    level={4}
                    style={{
                        color: "#33343E",
                        marginBottom: "6px",
                    }}
                >
                    {data}
                </Typography.Title>
                {linkDetail && (
                    <Link href={linkDetail}>
                        <Typography.Link>Detail</Typography.Link>
                    </Link>
                )}
            </Col>
        </Row>
    </Card>
);

const MenuCard = ({ children, ...rest }) => <Card {...rest}>{children}</Card>;

export default Dashboard;
