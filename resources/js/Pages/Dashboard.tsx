import BarHorizontalChart from "@/Components/Chart/BarHorizontal";
import DonutChart from "@/Components/Chart/Donut";
import PieChart from "@/Components/Chart/Pie";
import ProgressChart from "@/Components/Chart/Progress";
import TinyLineChart from "@/Components/Chart/TinyLine";
import { toHex, toHSL } from "@/Utils/utils";
import { EllipsisOutlined } from "@ant-design/icons";
import { Link } from "@inertiajs/inertia-react";
import {
    Card,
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
import React, { useEffect } from "react";
import { Main } from "../Layouts/Main";

interface IDashboardProps {
    budget_realization_percentage: number;
    total_program_realization: number;
    total_proposal: number;
    commitment_budget: {
        graphic_chart_1: [];
        graphic_chart_2: [];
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

const Dashboard = (props: IDashboardProps): JSX.Element => {
    const [form] = Form.useForm();

    return (
        <Main
            title="Dashboard"
            breadcrumbs={[{ label: "Dashboard", href: "/" }]}
        >
            <Row gutter={[24, 24]}>
                <Col span={24}>
                    <Form
                        form={form}
                        layout="vertical"
                        style={{ marginTop: "10px" }}
                    >
                        <Space>
                            <Form.Item
                                label="Tahun"
                                style={{
                                    width: "232px",
                                }}
                            >
                                <DatePicker
                                    style={{ width: "100%" }}
                                    picker="year"
                                />
                            </Form.Item>
                            <Form.Item
                                label="Periode"
                                style={{
                                    width: "232px",
                                }}
                            >
                                <Select />
                            </Form.Item>
                            <Form.Item
                                label="Sub Periode"
                                style={{
                                    width: "232px",
                                }}
                            >
                                <Select />
                            </Form.Item>
                        </Space>
                    </Form>
                </Col>
                <Col span={8}>
                    <TinyCard
                        data={props.total_proposal}
                        title="Jumlah Proposal"
                        linkDetail="/proposal"
                    />
                </Col>
                <Col span={8}>
                    <TinyCard
                        data={props.total_program_realization}
                        title="Jumlah Realisasi Program"
                        linkDetail="/"
                    />
                </Col>
                <Col span={8}>
                    <TinyCard
                        data={`${props.budget_realization_percentage}%`}
                        title="Presentase Realisasi Anggaran"
                        linkDetail="/"
                    />
                </Col>

                <Col span={24}>
                    <MenuCard title="Rekap Progres Program">
                        <Row gutter={24}>
                            <Col span={8}>
                                <Space
                                    direction="vertical"
                                    align="center"
                                    style={{ width: "100%" }}
                                >
                                    <DonutChart
                                        data={Object.keys(
                                            props.proposal_progress_percentages,
                                        ).map((key) => ({
                                            type: key,
                                            value: props
                                                .proposal_progress_percentages[
                                                key
                                            ],
                                        }))}
                                        color={(colorField) =>
                                            toHSL(colorField.type)
                                        }
                                        angleField="value"
                                        colorField="type"
                                        autoFit
                                        padding={40}
                                        label={false}
                                    />
                                    <Typography.Text
                                        style={{ textAlign: "center" }}
                                    >
                                        Workflow Progres Program Kegiatan
                                    </Typography.Text>
                                </Space>
                            </Col>
                            <Col span={16}>
                                <BarHorizontalChart
                                    data={Object.keys(
                                        props.proposal_progress_percentages,
                                    ).map((key) => ({
                                        type: key,
                                        value: props
                                            .proposal_progress_percentages[key],
                                    }))}
                                    color={(xField) => toHSL(xField.type)}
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
                                />
                            </Col>
                        </Row>
                    </MenuCard>
                </Col>

                <Col span={12}>
                    <MenuCard title="Presentase Anggaran Alokasi : Komitmen">
                        <Row>
                            <Col span={12}>
                                <Space
                                    direction="vertical"
                                    align="center"
                                    style={{ width: "100%" }}
                                >
                                    <PieChart
                                        data={[
                                            {
                                                type: "alokasi",
                                                value: Number(
                                                    props.commitment_budget
                                                        .pie_chart_1.used,
                                                ),
                                            },
                                            {
                                                type: "komitment",
                                                value: Number(
                                                    props.commitment_budget
                                                        .pie_chart_1.unused,
                                                ),
                                            },
                                        ]}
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
                                        height={300}
                                    />
                                    <Space size="large">
                                        <Space
                                            direction="vertical"
                                            align="center"
                                        >
                                            <Typography.Title level={3}>
                                                {Number(
                                                    props.commitment_budget
                                                        .pie_chart_1.used,
                                                )}
                                                %
                                            </Typography.Title>
                                            <Typography.Text type="secondary">
                                                Alokasi
                                            </Typography.Text>
                                        </Space>
                                        <Divider
                                            type="vertical"
                                            style={{ height: 50 }}
                                        />
                                        <Space
                                            direction="vertical"
                                            align="center"
                                        >
                                            <Typography.Title level={3}>
                                                {Number(
                                                    props.commitment_budget
                                                        .pie_chart_1.unused,
                                                )}
                                                %
                                            </Typography.Title>
                                            <Typography.Text type="secondary">
                                                Komitment
                                            </Typography.Text>
                                        </Space>
                                    </Space>
                                </Space>
                            </Col>
                            <Col span={12}>
                                <BarHorizontalChart
                                    data={[
                                        {
                                            type: "Sarana Prasarana",
                                            value: 38.5,
                                        },
                                        {
                                            type: "Pendidikan",
                                            value: 28.4,
                                        },
                                        {
                                            type: "Kesehatan",
                                            value: 12.3,
                                        },
                                        {
                                            type: "Pelestarian Alam",
                                            value: 10,
                                        },
                                        {
                                            type: "SMI Berbagi",
                                            value: 3.1,
                                        },
                                    ]}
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
                                />
                            </Col>
                        </Row>
                    </MenuCard>
                </Col>

                <Col span={12}>
                    <MenuCard title="Presentase Anggaran Komitmen : Realisasi">
                        <Row>
                            <Col span={12}>
                                <Space
                                    direction="vertical"
                                    align="center"
                                    style={{ width: "100%" }}
                                >
                                    <PieChart
                                        data={[
                                            {
                                                type: "komitmen",
                                                value: Number(
                                                    props.commitment_budget
                                                        .pie_chart_2.used,
                                                ),
                                            },
                                            {
                                                type: "realisasi",
                                                value: Number(
                                                    props.commitment_budget
                                                        .pie_chart_2.unused,
                                                ),
                                            },
                                        ]}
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
                                        height={300}
                                    />

                                    <Space size="large">
                                        <Space
                                            direction="vertical"
                                            align="center"
                                        >
                                            <Typography.Title level={3}>
                                                {Number(
                                                    props.commitment_budget
                                                        .pie_chart_2.used,
                                                )}
                                                %
                                            </Typography.Title>
                                            <Typography.Text type="secondary">
                                                Komitmen
                                            </Typography.Text>
                                        </Space>
                                        <Divider
                                            type="vertical"
                                            style={{ height: 50 }}
                                        />
                                        <Space
                                            direction="vertical"
                                            align="center"
                                        >
                                            <Typography.Title level={3}>
                                                {Number(
                                                    props.commitment_budget
                                                        .pie_chart_2.unused,
                                                )}
                                                %
                                            </Typography.Title>
                                            <Typography.Text type="secondary">
                                                Realisasi
                                            </Typography.Text>
                                        </Space>
                                    </Space>
                                </Space>
                            </Col>

                            <Col span={12}>
                                <BarHorizontalChart
                                    data={[
                                        {
                                            type: "Sarana Prasarana",
                                            value: 38.5,
                                        },
                                        {
                                            type: "Pendidikan",
                                            value: 28.4,
                                        },
                                        {
                                            type: "Kesehatan",
                                            value: 12.3,
                                        },
                                        {
                                            type: "Pelestarian Alam",
                                            value: 10,
                                        },
                                        {
                                            type: "SMI Berbagi",
                                            value: 3.1,
                                        },
                                    ]}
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
                                />
                            </Col>
                        </Row>
                    </MenuCard>
                </Col>

                <Col span={16}>
                    <MenuCard title="Program Berdasarkan Stakeholder">
                        <Row gutter={24}>
                            <Col span={8}>
                                <Space
                                    direction="vertical"
                                    align="center"
                                    style={{ width: "100%" }}
                                >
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
                                            toHSL(colorField.type)
                                        }
                                        angleField="value"
                                        colorField="type"
                                        autoFit
                                        padding={40}
                                        label={false}
                                    />
                                    <Typography.Text
                                        style={{ textAlign: "center" }}
                                    >
                                        Workflow Progres Program Kegiatan
                                    </Typography.Text>
                                </Space>
                            </Col>
                            <Col span={16}>
                                <BarHorizontalChart
                                    data={Object.keys(
                                        props.paid_proposal_by_stakeholder,
                                    ).map((key) => ({
                                        type: key,
                                        value: Number(
                                            props.paid_proposal_by_stakeholder[
                                                key
                                            ],
                                        ),
                                    }))}
                                    color={(yField) => toHSL(yField.type)}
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
                                />
                            </Col>
                        </Row>
                    </MenuCard>
                </Col>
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
                                            percent={item.percentage}
                                            color={[
                                                toHSL(item.title),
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
            </Row>
        </Main>
    );
};

const TinyCard = ({ title, linkDetail, data }) => (
    <Card>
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
                <Link href={linkDetail}>
                    <Typography.Link>Detail</Typography.Link>
                </Link>
            </Col>
        </Row>
    </Card>
);

const MenuCard = ({ children, ...rest }) => (
    <Card
        {...rest}
        extra={
            <Dropdown
                overlay={
                    <Menu
                        items={[
                            {
                                label: <div>1st menu item</div>,
                                key: "0",
                            },
                        ]}
                    />
                }
                trigger={["click"]}
            >
                <Typography.Text type="secondary" style={{ cursor: "pointer" }}>
                    <EllipsisOutlined />
                </Typography.Text>
            </Dropdown>
        }
    >
        {children}
    </Card>
);

export default Dashboard;
