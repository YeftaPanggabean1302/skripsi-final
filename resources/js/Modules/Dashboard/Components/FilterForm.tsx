import ButtonFilter from "@/Components/Button/ButtonFilter";
import InputDateWrapper from "@/Components/Container/InputDateContainer";
import DropdownInput from "@/Components/Form/Inputs/DropdownInput";
import FilterIcon from "@/Components/Icon/FilterIcon";
import { Permission } from "@/Enums/Permission";
import Icon, { DownOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Checkbox,
    Col,
    DatePicker,
    Drawer,
    Form,
    Row,
    Select,
    Space,
    Typography,
} from "antd";
import moment from "moment";
import React, { useState } from "react";

const FilterForm = (props: { permissions: string[] }) => {
    const { permissions } = props;

    const [form] = Form.useForm();

    const [open, setOpen] = useState(false);

    const showDrawer = () => {
        setOpen(true);
    };

    const onClose = () => {
        setOpen(false);
    };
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
        <>
            <Form
                form={form}
                layout="vertical"
                initialValues={{
                    year: moment(queryParams.get("year") || new Date()),
                    subPeriod: queryParams.get("sub_period"),
                    activeChart: queryParams.get("active_chart")?.split(","),
                }}
            >
                <Row className="hidden-lg" justify="end">
                    <ButtonFilter onClick={showDrawer} size="large">
                        Pilih Filter
                    </ButtonFilter>
                </Row>

                <Row
                    style={{ display: "none" }}
                    className="visible-lg"
                    justify="space-between"
                >
                    <Col>
                        <Space size={27}>
                            <Form.Item
                                label={
                                    <Typography.Text
                                        style={{
                                            color: "#007AA9",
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
                                    <Form.Item name="year" noStyle>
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
                                            onChange={(value) =>
                                                handleFilter({
                                                    year: value.year(),
                                                })
                                            }
                                        />
                                    </Form.Item>
                                </InputDateWrapper>
                            </Form.Item>
                            <Form.Item
                                label={
                                    <Typography.Text
                                        style={{
                                            color: "#007AA9",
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
                                    <Form.Item name="subPeriod" noStyle>
                                        <Select
                                            options={triwulanSubPeriods.map(
                                                (period) => ({
                                                    label: period,
                                                    value: period,
                                                }),
                                            )}
                                            onChange={(value) =>
                                                handleFilter({
                                                    sub_period: value,
                                                })
                                            }
                                            style={{
                                                width: "100%",
                                            }}
                                            className="prefix-padding input-ghost"
                                            placeholder="Pilih sub periode"
                                            allowClear={true}
                                        />
                                    </Form.Item>
                                </InputDateWrapper>
                            </Form.Item>
                            <Form.Item
                                name="activeChart"
                                label={
                                    <Typography.Text
                                        style={{
                                            color: "#007AA9",
                                            fontWeight: 500,
                                        }}
                                    >
                                        Tampilkan Berdasarkan
                                    </Typography.Text>
                                }
                                style={{
                                    width: "232px",
                                }}
                            >
                                <DropdownInput label="Filter">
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
                                                {permissions.includes(
                                                    Permission.dashboardJumlahProposal,
                                                ) && (
                                                    <Col span={24}>
                                                        <Checkbox value="total_proposal">
                                                            Jumlah Proposal
                                                        </Checkbox>
                                                    </Col>
                                                )}
                                                {permissions.includes(
                                                    Permission.dashboardJumlahRealisasiProgram,
                                                ) && (
                                                    <Col span={24}>
                                                        <Checkbox value="total_program_realization">
                                                            Jumlah Realisasi
                                                            Program
                                                        </Checkbox>
                                                    </Col>
                                                )}
                                                {permissions.includes(
                                                    Permission.dashboardPresentaseRealisasiAnggaran,
                                                ) && (
                                                    <Col span={24}>
                                                        <Checkbox value="budget_realization_percentage">
                                                            Presentase Realisasi
                                                            Anggaran
                                                        </Checkbox>
                                                    </Col>
                                                )}
                                                {permissions.includes(
                                                    Permission.dashboardRekapProgresProgram,
                                                ) && (
                                                    <Col span={24}>
                                                        <Checkbox value="proposal_progress_percentages">
                                                            Rekap Progres
                                                            Program
                                                        </Checkbox>
                                                    </Col>
                                                )}
                                                {permissions.includes(
                                                    Permission.dashboardAnggaran,
                                                ) && (
                                                    <Col span={24}>
                                                        <Checkbox value="commitment_budget">
                                                            Anggaran
                                                        </Checkbox>
                                                    </Col>
                                                )}
                                                {permissions.includes(
                                                    Permission.dashboardProgramBerdasarkanStakeholder,
                                                ) && (
                                                    <Col span={24}>
                                                        <Checkbox value="paid_proposal_by_stakeholder">
                                                            Program Berdasarkan
                                                            Stakeholder
                                                        </Checkbox>
                                                    </Col>
                                                )}
                                                {permissions.includes(
                                                    Permission.dashboardAnggaranPerWilayah,
                                                ) && (
                                                    <Col span={24}>
                                                        <Checkbox value="paid_proposal_by_region">
                                                            Anggaran Per Wilayah
                                                        </Checkbox>
                                                    </Col>
                                                )}
                                                {permissions.includes(
                                                    Permission.dashboardSebaranWilayahBantuan,
                                                ) && (
                                                    <Col span={24}>
                                                        <Checkbox value="distribution_memo_commitment_percentage_table">
                                                            Sebaran Wilayah
                                                            Bantuan
                                                        </Checkbox>
                                                    </Col>
                                                )}
                                            </Row>
                                        </Checkbox.Group>
                                    </Form.Item>
                                </DropdownInput>
                            </Form.Item>
                        </Space>
                    </Col>
                </Row>
            </Form>
            <Drawer
                title="Pilih Filter"
                placement="bottom"
                closable={false}
                onClose={onClose}
                visible={open}
                key="bottom"
            >
                <Form
                    form={form}
                    layout="vertical"
                    initialValues={{
                        year: moment(queryParams.get("year") || new Date()),
                        subPeriod: queryParams.get("sub_period"),
                        activeChart: queryParams
                            .get("active_chart")
                            ?.split(","),
                    }}
                >
                    <Form.Item
                        label={
                            <Typography.Text
                                style={{
                                    color: "#007AA9",
                                    fontWeight: 500,
                                }}
                            >
                                Tahun
                            </Typography.Text>
                        }
                    >
                        <InputDateWrapper>
                            <Form.Item name="year" noStyle>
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
                                    onChange={(value) =>
                                        handleFilter({ year: value.year() })
                                    }
                                />
                            </Form.Item>
                        </InputDateWrapper>
                    </Form.Item>
                    <Form.Item
                        label={
                            <Typography.Text
                                style={{
                                    color: "#007AA9",
                                    fontWeight: 500,
                                }}
                            >
                                Sub Periode
                            </Typography.Text>
                        }
                    >
                        <InputDateWrapper>
                            <Form.Item name="subPeriod" noStyle>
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
                            </Form.Item>
                        </InputDateWrapper>
                    </Form.Item>
                    <Form.Item
                        name="activeChart"
                        label={
                            <Typography.Text
                                style={{
                                    color: "#007AA9",
                                    fontWeight: 500,
                                }}
                            >
                                Tampilkan Berdasarkan
                            </Typography.Text>
                        }
                    >
                        <DropdownInput label="Filter">
                            <Row justify="space-between" align="middle">
                                <Typography.Text type="secondary" strong>
                                    Konten Dashboard
                                </Typography.Text>
                            </Row>
                            <Form.Item name="activeChart">
                                <Checkbox.Group
                                    onChange={(values) =>
                                        handleFilter({
                                            active_chart: values.join(","),
                                        })
                                    }
                                >
                                    <Row
                                        gutter={[0, 4]}
                                        style={{ width: "300px" }}
                                    >
                                        {permissions.includes(
                                            Permission.dashboardJumlahProposal,
                                        ) && (
                                            <Col span={24}>
                                                <Checkbox value="total_proposal">
                                                    Jumlah Proposal
                                                </Checkbox>
                                            </Col>
                                        )}
                                        {permissions.includes(
                                            Permission.dashboardJumlahRealisasiProgram,
                                        ) && (
                                            <Col span={24}>
                                                <Checkbox value="total_program_realization">
                                                    Jumlah Realisasi Program
                                                </Checkbox>
                                            </Col>
                                        )}
                                        {permissions.includes(
                                            Permission.dashboardPresentaseRealisasiAnggaran,
                                        ) && (
                                            <Col span={24}>
                                                <Checkbox value="budget_realization_percentage">
                                                    Presentase Realisasi
                                                    Anggaran
                                                </Checkbox>
                                            </Col>
                                        )}
                                        {permissions.includes(
                                            Permission.dashboardRekapProgresProgram,
                                        ) && (
                                            <Col span={24}>
                                                <Checkbox value="proposal_progress_percentages">
                                                    Rekap Progres Program
                                                </Checkbox>
                                            </Col>
                                        )}
                                        {permissions.includes(
                                            Permission.dashboardAnggaran,
                                        ) && (
                                            <Col span={24}>
                                                <Checkbox value="commitment_budget">
                                                    Anggaran
                                                </Checkbox>
                                            </Col>
                                        )}
                                        {permissions.includes(
                                            Permission.dashboardProgramBerdasarkanStakeholder,
                                        ) && (
                                            <Col span={24}>
                                                <Checkbox value="paid_proposal_by_stakeholder">
                                                    Program Berdasarkan
                                                    Stakeholder
                                                </Checkbox>
                                            </Col>
                                        )}
                                        {permissions.includes(
                                            Permission.dashboardAnggaranPerWilayah,
                                        ) && (
                                            <Col span={24}>
                                                <Checkbox value="paid_proposal_by_region">
                                                    Anggaran Per Wilayah
                                                </Checkbox>
                                            </Col>
                                        )}
                                        {permissions.includes(
                                            Permission.dashboardSebaranWilayahBantuan,
                                        ) && (
                                            <Col span={24}>
                                                <Checkbox value="distribution_memo_commitment_percentage">
                                                    Sebaran Wilayah Bantuan
                                                </Checkbox>
                                            </Col>
                                        )}
                                    </Row>
                                </Checkbox.Group>
                            </Form.Item>
                        </DropdownInput>
                    </Form.Item>
                </Form>
            </Drawer>
        </>
    );
};

export default FilterForm;
