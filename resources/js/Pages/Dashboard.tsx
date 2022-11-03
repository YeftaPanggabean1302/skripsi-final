import BarHorizontalChart from "@/Components/Chart/BarHorizontal";
import DonutChart from "@/Components/Chart/Donut";
import PieChart from "@/Components/Chart/Pie";
import ProgressChart from "@/Components/Chart/Progress";
import { toHSL } from "@/Utils/utils";
import { EllipsisOutlined, FilterOutlined } from "@ant-design/icons";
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
    Menu,
    Row,
    Select,
    Space,
    Typography,
} from "antd";
import moment from "moment";
import React from "react";
import { Main } from "../Layouts/Main";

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

const generateHsl = (str: string, strArr: string[]) => {
    const index = strArr.findIndex((key) => str === key);
    const hue = (((index + 60) * index) % 356) + 5;
    const sat = (((index + 20) * index) % 56) + 35;
    const lit = (((index + 20) * index) % 21) + 50;
    return toHSL(str, {
        hue: [hue - 5, hue],
        sat: [sat - 5, sat],
        lit: [lit - 5, lit],
    });
};

const Dashboard = (props: IDashboardProps): JSX.Element => {
    return (
        <Main
            title="Dashboard"
            breadcrumbs={[{ label: "Dashboard", href: "/" }]}
        >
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
                            <Row gutter={24}>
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
                                                color={(colorField) =>
                                                    generateHsl(
                                                        colorField.type,
                                                        Object.keys(
                                                            props.proposal_progress_percentages,
                                                        ),
                                                    )
                                                }
                                                angleField="value"
                                                colorField="type"
                                                autoFit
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
                                        color={(xField) =>
                                            generateHsl(
                                                xField.type,
                                                Object.keys(
                                                    props.proposal_progress_percentages,
                                                ),
                                            )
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
                                    <Col span={12}>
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
                                                    color={(colorField) =>
                                                        generateHsl(
                                                            colorField.type,
                                                            ["used", "unused"],
                                                        )
                                                    }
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
                                                            fontSize: 14,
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
                                                    autoFit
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
                                            color={() =>
                                                generateHsl("used", [
                                                    "used",
                                                    "unused",
                                                ])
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
                                        />
                                    </Col>
                                </Row>
                            </MenuCard>
                        </Col>

                        <Col span={12}>
                            <MenuCard title="Presentase Anggaran Komitmen : Realisasi">
                                <Row>
                                    <Col span={12}>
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
                                                    color={(colorField) =>
                                                        generateHsl(
                                                            colorField.type,
                                                            ["used", "unused"],
                                                        )
                                                    }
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
                                                            fontSize: 14,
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
                                                    autoFit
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
                                            color={() =>
                                                generateHsl("used", [
                                                    "used",
                                                    "unused",
                                                ])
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
                                <Col span={8}>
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
                                                color={(colorField) =>
                                                    generateHsl(
                                                        colorField.type,
                                                        Object.keys(
                                                            props.paid_proposal_by_stakeholder,
                                                        ),
                                                    )
                                                }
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
                                                autoFit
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
                                        color={(yField) =>
                                            generateHsl(
                                                yField.type,
                                                Object.keys(
                                                    props.paid_proposal_by_stakeholder,
                                                ),
                                            )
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
                {props?.paid_proposal_by_province !== null && (
                    <Col span={8} style={{ height: "auto" }}>
                        <MenuCard
                            title="Anggaran Per Wilayah"
                            style={{ height: "100%" }}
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
                                        props.paid_proposal_by_province[key],
                                    ),
                                }))}
                                renderItem={(item) => (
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
                                                            marginBottom: "0px",
                                                        }}
                                                    >
                                                        {item.title}
                                                    </Typography.Title>
                                                </Col>
                                                <Col>
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            marginBottom: "0px",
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
                                                percent={item.percentage / 100}
                                                color={[
                                                    generateHsl(
                                                        item.title,
                                                        Object.keys(
                                                            props.paid_proposal_by_province,
                                                        ),
                                                    ),
                                                    "#E8EDF3",
                                                ]}
                                                autoFit
                                            />
                                        </Space>
                                    </List.Item>
                                )}
                            />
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
            style={{ marginTop: "10px" }}
            initialValues={{
                year: moment(queryParams.get("year") || new Date()),
                subPeriod: queryParams.get("sub_period"),
                activeChart: queryParams.get("active_chart")?.split(","),
            }}
        >
            <Row justify="space-between">
                <Col>
                    <Space>
                        <Form.Item
                            name="year"
                            label="Tahun"
                            style={{
                                width: "232px",
                            }}
                        >
                            <DatePicker
                                style={{ width: "100%" }}
                                picker="year"
                                allowClear={false}
                                onChange={(value) =>
                                    handleFilter({ year: value.year() })
                                }
                            />
                        </Form.Item>
                        <Form.Item
                            name="subPeriod"
                            label="Sub Periode"
                            style={{
                                width: "232px",
                            }}
                        >
                            <Select
                                options={triwulanSubPeriods.map((period) => ({
                                    label: period,
                                    value: period,
                                }))}
                                onChange={(value) =>
                                    handleFilter({ sub_period: value })
                                }
                                placeholder="Pilih sub periode"
                                allowClear={true}
                            />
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
                            <Button icon={<FilterOutlined />}>Filter</Button>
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
