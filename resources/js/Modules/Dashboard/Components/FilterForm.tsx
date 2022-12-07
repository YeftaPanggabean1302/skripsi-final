import InputDateWrapper from "@/Components/Container/InputDateContainer";
import { DownOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Button, Card, Checkbox, Col, DatePicker, Dropdown, Form, Row, Select, Space, Typography } from "antd";
import moment from "moment";
import React from "react";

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
                            <InputDateWrapper>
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
                            </InputDateWrapper>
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
                            <InputDateWrapper>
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
                            </InputDateWrapper>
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
                                                    <Checkbox value="paid_proposal_by_region">
                                                        Anggaran Per Wilayah
                                                    </Checkbox>
                                                </Col>
                                                <Col span={24}>
                                                    <Checkbox value="distribution_memo_commitment_percentage">
                                                        Sebaran Wilayah Bantuan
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

export default FilterForm;
