import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { MemoStatus, TDataFormMemo } from "@/Modules/DistributionMemo";
import { TDataProposal } from "@/Modules/Proposals";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Col,
    Form,
    Input,
    Row,
    Space,
    Table,
    TableColumnsType,
    Typography,
} from "antd";
import React from "react";
import { useForm } from "react-hook-form";

const Create = (props) => {
    const { isLoading, setIsLoading } = useLoading();
    const [selectedRows, setSelectedRows] = React.useState([]);

    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = React.useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const {
        handleSubmit,
        control,
        watch,
        formState: { isValid },
    } = useForm<TDataFormMemo>({
        mode: "onChange",
    });

    const onSubmit = handleSubmit((data) => {
        const updatedData: any = {
            ...data,
            attachment: data.upload_file,
            proposalArray: selectedRows?.map((row) => ({
                id_proposal: row.id,
                total: row.total_budget,
            })),
            status: MemoStatus.DraftMemo,
        };

        Inertia.post(`${EndpointRoute.CreateDistributionMemo}`, updatedData, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    const onSave = handleSubmit((data) => {
        const updatedData: any = {
            ...data,
            attachment: data.upload_file,
            proposalArray: selectedRows?.map((row) => ({
                id_proposal: row.id,
                total: row.total_budget,
            })),
            status: MemoStatus.NeedApproval,
        };

        Inertia.post(`${EndpointRoute.CreateDistributionMemo}`, updatedData, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    const columns: TableColumnsType<any> = React.useMemo(
        () => [
            {
                title: "Judul Proposal",
                key: "title",
                dataIndex: "title",
                sorter: true,
            },
            {
                title: "Tipe",
                key: "type",
                dataIndex: "type",
                sorter: false,
            },
            {
                title: "Sektor",
                key: "sector",
                dataIndex: "sector",
                sorter: false,
            },
            {
                title: "Jumlah",
                key: "total_budget",
                dataIndex: "total_budget",
                sorter: false,
            },
            {
                title: "Pengusul",
                key: "proposer",
                dataIndex: "proposer",
                sorter: false,
            },
            {
                title: "Wilayah",
                key: "location_province",
                dataIndex: "location_province",
                sorter: false,
            },
        ],
        [],
    );

    // TODO change data type
    const recapColumns: TableColumnsType<any> = React.useMemo(
        () => [
            {
                title: "Sektor",
                key: "sector",
                dataIndex: "sector",
                sorter: false,
                width: 300,
            },
            {
                title: "Jumlah (RP)",
                key: "total_budget",
                dataIndex: "total_budget",
                sorter: false,
                width: 200,
            },
            {
                title: "Sub Total (Rp)",
                key: "sub_total",
                dataIndex: "sub_total",
                sorter: false,
            },
        ],
        [],
    );

    const onSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const groupBy = function (xs, key) {
        const result = xs.reduce(function (rv, x) {
            (rv[x[key]] = rv[x[key]] || []).push(x);
            return rv;
        }, {});

        const result2 = Object.keys(result).map(function (key, index) {
            return {
                sector: key,
                sub_total: result[key].reduce(
                    (a, b) => a + parseInt(b.total_budget),
                    0,
                ),
                proposals: result[key],
            };
        });

        return result2;
    };

    const recapData = React.useMemo(() => {
        return groupBy(selectedRows, "sector");
    }, [selectedRows]);

    return (
        <>
            <Main
                title="Memo Penyaluran"
                breadcrumbs={[
                    { label: "Memo Penyaluran", href: Route.DistributionMemo },
                    { label: "Tambah Memo Penyaluran", href: null },
                ]}
            >
                <Form colon={false} style={{ width: "100%" }} layout="vertical">
                    <Row align="middle" justify="space-between">
                        <HeaderTitle title="Tambah Penerima Bantuan" />

                        <Space direction="horizontal">
                            <Button
                                loading={isLoading}
                                disabled={!isValid}
                                type="default"
                                onClick={onSave}
                            >
                                Simpan
                            </Button>
                            <Button type="primary" onClick={onSubmit}>
                                Kirim
                            </Button>
                        </Space>
                    </Row>
                    <BoxContainer
                        title={
                            <Typography.Title level={5}>
                                Detail Memo Penyaluran
                            </Typography.Title>
                        }
                    >
                        <Container>
                            <Row gutter={30}>
                                <Col span={8}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="memo_number"
                                                label="Nomor"
                                                placeholder="Nomor"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                                <Col span={8}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="batch"
                                                label="Tahapan"
                                                placeholder="Tahapan"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                                <Col span={8}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="year"
                                                label="Tahun"
                                                placeholder="Tahun"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                            <Row gutter={30}>
                                <Col span={24}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextAreaInput
                                                control={control}
                                                name="description"
                                                label="Perihal"
                                                placeholder="Perihal"
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>
                            <Row gutter={30}>
                                <Col span={24} style={{ display: "flex" }}>
                                    <Typography.Text
                                        style={{
                                            margin: "5px 1rem 5px 0",
                                        }}
                                    >
                                        Lampiran Memo
                                    </Typography.Text>
                                    <ControlledFileInput
                                        placeholder="Tambah File"
                                        label=""
                                        control={control}
                                        name="upload_file"
                                        labelCol={{ xs: 24 }}
                                        module="upload_file"
                                        prefix={watch("batch")}
                                        fileVersion={1}
                                    />
                                </Col>
                            </Row>
                        </Container>
                    </BoxContainer>

                    <BoxContainer
                        title={
                            <Row justify="space-between" align="middle">
                                <Col>
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Daftar Dokumen Pendukung
                                    </Typography.Title>
                                </Col>
                                <Col>
                                    <Input.Search
                                        placeholder="Cari"
                                        onSearch={onSearch}
                                        style={{ width: 200 }}
                                    />
                                </Col>
                            </Row>
                        }
                    >
                        <Table
                            columns={columns}
                            dataSource={props.proposalMemo.items}
                            rowKey={(record) => record.id.toString()}
                            rowSelection={{
                                type: "checkbox",
                                onChange: (
                                    selectedRowKeys: React.Key[],
                                    selectedRows: TDataProposal[],
                                ) => {
                                    setSelectedRows(selectedRows);
                                },
                                getCheckboxProps: (record: TDataProposal) => ({
                                    name: record.title,
                                }),
                            }}
                            pagination={{
                                current: props.proposalMemo.meta.page,
                                pageSize: props.proposalMemo.meta.perPage,
                                total: props.proposalMemo.meta.total,
                                pageSizeOptions: [10, 20, 50],
                                showSizeChanger: true,
                                showTotal: (
                                    total: number,
                                    range: [number, number],
                                ) =>
                                    `${range[0]}-${range[1]} of ${total} items`,
                            }}
                        />
                    </BoxContainer>

                    <BoxContainer
                        title={
                            <Typography.Title level={5}>
                                Rekap per Sektor (Proposal yang Dipilih)
                            </Typography.Title>
                        }
                    >
                        <Table
                            columns={recapColumns}
                            rowKey={(record) => record.sector}
                            expandable={{
                                expandedRowRender: (record) => {
                                    return record.proposals.map(
                                        (proposal, index) => {
                                            return (
                                                <div
                                                    style={{ display: "flex" }}
                                                >
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            width: "285px",
                                                            marginLeft: "60px",
                                                        }}
                                                    >
                                                        {index + 1} .{" "}
                                                        {proposal.title}
                                                    </Typography.Text>
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            width: "200px",
                                                        }}
                                                    >
                                                        {proposal.total_budget}
                                                    </Typography.Text>
                                                    <span></span>
                                                </div>
                                            );
                                        },
                                    );
                                },
                                rowExpandable: () => true,
                            }}
                            dataSource={recapData}
                            footer={() => (
                                <div
                                    style={{
                                        backgroundColor: "#E7E8F2",
                                        padding: "14px 16px",
                                        display: "flex",
                                        fontWeight: "bold",
                                    }}
                                >
                                    <span
                                        style={{
                                            width: "300px",
                                            textAlign: "right",
                                        }}
                                    >
                                        Total
                                    </span>
                                    <span
                                        style={{
                                            textAlign: "right",
                                            width: "102px",
                                        }}
                                    >
                                        {selectedRows.length}
                                    </span>
                                    <span style={{ marginLeft: "127px" }}>
                                        {selectedRows.reduce(
                                            (prevValue, currValue) =>
                                                prevValue +
                                                parseInt(
                                                    currValue.total_budget,
                                                ),
                                            0,
                                        )}
                                    </span>
                                </div>
                            )}
                        />
                    </BoxContainer>
                </Form>
            </Main>
        </>
    );
};

export default Create;
