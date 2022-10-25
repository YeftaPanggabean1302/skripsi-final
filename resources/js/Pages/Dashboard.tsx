import BarHorizontalChart from "@/Components/Chart/BarHorizontal";
import DonutChart from "@/Components/Chart/Donut";
import PieChart from "@/Components/Chart/Pie";
import ProgressChart from "@/Components/Chart/Progress";
import TinyLineChart from "@/Components/Chart/TinyLine";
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
import React from "react";
import { Main } from "../Layouts/Main";

const Index = (): JSX.Element => {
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
                    <TinyLineCard
                        data={[3, 20, 11, 15, 21, 26, 34]}
                        percentage="+7%"
                        title="Jumlah Proposal"
                        linkDetail="/proposal"
                    />
                </Col>
                <Col span={8}>
                    <TinyLineCard
                        data={[1, 10, 16, 31, 34, 23, 45]}
                        percentage="+14%"
                        title="Jumlah Realisasi Program"
                        linkDetail="/"
                    />
                </Col>
                <Col span={8}>
                    <TinyLineCard
                        data={[2, 7, 16, 29, 23, 10, 34]}
                        percentage="+23%"
                        title="Presentase Realisasi Anggaran"
                        linkDetail="/"
                    />
                </Col>

                <Col span={8} style={{ height: "auto" }}>
                    <MenuCard
                        title="Rekap Status Proposal"
                        style={{ height: "100%" }}
                    >
                        <DonutChart
                            data={[
                                { type: "fsa", value: 10 },
                                { type: "survey", value: 10 },
                                { type: "assessment", value: 10 },
                            ]}
                            angleField="value"
                            colorField="type"
                            label={{
                                type: "spider",
                                content: "{value}",
                            }}
                            padding={50}
                        />
                    </MenuCard>
                </Col>
                <Col span={16}>
                    <MenuCard title="Rekap Progres Program">
                        <Row gutter={24}>
                            <Col span={8}>
                                <Space
                                    direction="vertical"
                                    align="center"
                                    style={{ width: "100%" }}
                                >
                                    <DonutChart
                                        data={[
                                            { type: "fsa", value: 10 },
                                            { type: "survey", value: 10 },
                                            { type: "assessment", value: 10 },
                                        ]}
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
                                    data={[
                                        { type: "Anggaran TJSL", value: 10 },
                                        { type: "Memo Anggaran", value: 10 },
                                        { type: "Draft Kerja Sama", value: 15 },
                                        { type: "FPPK", value: 15 },
                                        { type: "BAST", value: 10 },
                                        { type: "SPM", value: 10 },
                                        { type: "Site Visit", value: 10 },
                                        { type: "Lainnya", value: 20 },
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

                <Col span={24}>
                    <MenuCard title="Rekap Progres Program">
                        <Row gutter={24}>
                            <Col
                                span={12}
                                style={{ borderRight: "1px solid #f0f0f0" }}
                            >
                                <Row>
                                    <Col span={12}>
                                        <Space
                                            direction="vertical"
                                            align="center"
                                            style={{ width: "100%" }}
                                        >
                                            <Typography.Text
                                                style={{ textAlign: "center" }}
                                            >
                                                Presentase Anggaran Alokasi :
                                                Komitmen
                                            </Typography.Text>

                                            <PieChart
                                                data={[
                                                    {
                                                        type: "alokasi",
                                                        value: 40,
                                                    },
                                                    {
                                                        type: "komitment",
                                                        value: 60,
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
                                                        60%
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
                                                        40%
                                                    </Typography.Title>
                                                    <Typography.Text type="secondary">
                                                        Komitment
                                                    </Typography.Text>
                                                </Space>
                                            </Space>
                                        </Space>
                                    </Col>
                                    <Col span={12}>
                                        <Space
                                            direction="vertical"
                                            align="center"
                                            style={{ width: "100%" }}
                                        >
                                            <Typography.Text
                                                style={{ textAlign: "center" }}
                                            >
                                                Presentase Anggaran Komitmen :
                                                Realisasi
                                            </Typography.Text>

                                            <PieChart
                                                data={[
                                                    {
                                                        type: "alokasi",
                                                        value: 40,
                                                    },
                                                    {
                                                        type: "komitment",
                                                        value: 60,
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
                                                        60%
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
                                                        40%
                                                    </Typography.Title>
                                                    <Typography.Text type="secondary">
                                                        Realisasi
                                                    </Typography.Text>
                                                </Space>
                                            </Space>
                                        </Space>
                                    </Col>
                                </Row>
                            </Col>
                            <Col span={12}>
                                <Row>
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
                                    <Col span={12}>
                                        <BarHorizontalChart
                                            data={[
                                                {
                                                    type: "Pengentasan Kem",
                                                    value: 0,
                                                },
                                                {
                                                    type: "Sarana Ibadah",
                                                    value: 0,
                                                },
                                                {
                                                    type: "PUMK",
                                                    value: 0,
                                                },
                                                {
                                                    type: "Bencana Alam",
                                                    value: 0,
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
                                        data={[
                                            { type: "fsa", value: 10 },
                                            { type: "survey", value: 10 },
                                            { type: "assessment", value: 10 },
                                        ]}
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
                                    data={[
                                        { type: "DPR", value: 32.8 },
                                        { type: "DPD", value: 10 },
                                        { type: "Kemenkeu", value: 15 },
                                        { type: "BPK", value: 10.8 },
                                        { type: "NGO / Yayasan", value: 32.8 },
                                        {
                                            type: "Lembaga Pendidikan",
                                            value: 13.5,
                                        },
                                        { type: "Lainnya", value: 10.8 },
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
                            dataSource={[
                                { title: "DKI Jakarta", percentage: 0 },
                                { title: "Jawa", percentage: 0.574 },
                                { title: "Sumatra", percentage: 0.106 },
                                {
                                    title: "Indonesia Tengah dan Timur",
                                    percentage: 0.319,
                                },
                            ]}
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
                                                    {(
                                                        item.percentage * 100
                                                    ).toFixed(1)}
                                                    %
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <ProgressChart
                                            percent={item.percentage}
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

const TinyLineCard = ({ title, percentage, linkDetail, data }) => (
    <Card>
        <Row justify="space-between" align="middle">
            <Col>
                <Typography.Text type="secondary">{title}</Typography.Text>
            </Col>
            <Col>
                <Typography.Title level={5} style={{ color: "#01048A" }}>
                    {percentage}
                </Typography.Title>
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
                    {data[data.length - 1]}
                </Typography.Title>
                <Link href={linkDetail}>
                    <Typography.Link>Detail</Typography.Link>
                </Link>
            </Col>
            <Col>
                <TinyLineChart data={data} height={58} width={150} />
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

export default Index;
