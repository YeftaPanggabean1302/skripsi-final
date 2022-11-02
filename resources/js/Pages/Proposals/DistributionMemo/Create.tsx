import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import DistributionMemoProposalList from "@/Components/Detail/DistributionMemo/DistributionMemoProposalList";
import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import {
    MemoStatus,
    TDataFormMemo,
    TDistributionMemoCreateProps,
} from "@/Modules/DistributionMemo";
import { TDataProposal } from "@/Modules/Proposals";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Input, Row, Space, Typography } from "antd";
import React from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";

const Create = (props: TDistributionMemoCreateProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [selectedRows, setSelectedRows] = React.useState({
        items: [],
    });

    const { error } = props;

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

    const schema: yup.SchemaOf<TDataFormMemo> = yup.object().shape({
        memo_number: yup.string().required("Field nomor wajib diisi"),
        batch: yup.string().required("Field tahapan wajib diisi"),
        year: yup.string().required("Field tahun Wajib diisi"),
        description: yup.string().required("Field perihal wajib diisi"),
        attachment: yup.string(),
        upload_file: yup.string(),
    });

    const {
        handleSubmit,
        control,
        watch,
        formState: { isValid },
    } = useForm<TDataFormMemo>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        const updatedData: any = {
            ...data,
            attachment: data.upload_file,
            proposalArray: selectedRows?.items?.map((row) => ({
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

    const onSave = handleSubmit((data) => {
        const updatedData: any = {
            ...data,
            attachment: data.upload_file,
            proposalArray: selectedRows?.items?.map((row) => ({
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

    const onSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    return (
        <>
            <Main
                title="Tambah Memo Penyaluran"
                breadcrumbs={[
                    {
                        label: "Daftar Memo penyaluran",
                        href: Route.DistributionMemo,
                    },
                    {
                        label: "Tambah Memo Penyaluran",
                        href: Route.CreateDistributionMemo,
                    },
                ]}
            >
                <Form
                    colon={false}
                    style={{ width: "100%", marginTop: "2rem" }}
                    layout="vertical"
                >
                    <BoxContainer
                        title={
                            <Row align="middle" justify="space-between">
                                <Typography.Title level={5}>
                                    Tambah Memo Penyaluran
                                </Typography.Title>

                                <Space direction="horizontal">
                                    {props?.templateForm && (
                                        <Button
                                            loading={isLoading}
                                            type="link"
                                            href={props?.templateForm}
                                            style={{
                                                border: "1px solid #01048A",
                                            }}
                                        >
                                            Download Template
                                        </Button>
                                    )}
                                    <Button
                                        loading={isLoading}
                                        type="default"
                                        onClick={onSave}
                                        style={{ border: "1px solid #01048A" }}
                                    >
                                        Simpan
                                    </Button>
                                    <Button
                                        disabled={
                                            !isValid ||
                                            selectedRows?.items?.length < 1
                                        }
                                        type="primary"
                                        onClick={onSubmit}
                                        style={{
                                            ...(isValid &&
                                                selectedRows?.items?.length >
                                                    0 && {
                                                    backgroundColor: "#01048A",
                                                }),
                                        }}
                                    >
                                        Kirim
                                    </Button>
                                </Space>
                            </Row>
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
                                                errorMessage={
                                                    error?.errors?.memo_number
                                                }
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
                                                errorMessage={
                                                    error?.errors?.batch
                                                }
                                            />
                                        </Col>
                                    </Row>
                                </Col>
                                <Col span={8}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                type="number"
                                                name="year"
                                                label="Tahun"
                                                placeholder="Tahun"
                                                errorMessage={
                                                    error?.errors?.year
                                                }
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
                                                errorMessage={
                                                    error?.errors?.description
                                                }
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
                                        module="distribution-memos"
                                        prefix={watch("batch")}
                                        fileVersion={1}
                                        accept=".doc, .docx"
                                        errorMessage={
                                            error?.errors?.upload_file
                                        }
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
                                        Daftar Proposal (Status Approve
                                        Proposal)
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
                        <DistributionMemoProposalList
                            proposalMemo={props?.proposalMemo}
                            showTitle={false}
                            rowSelection={{
                                type: "checkbox",
                                onChange: (
                                    selectedRowKeys: React.Key[],
                                    selectedRows: TDataProposal[],
                                ) => {
                                    setSelectedRows({
                                        items: selectedRows,
                                    });
                                },
                                getCheckboxProps: (record: TDataProposal) => ({
                                    name: record.title,
                                }),
                            }}
                        />
                    </BoxContainer>

                    <DistributionMemoProposalRecap
                        proposalMemo={selectedRows}
                    />
                </Form>
            </Main>
        </>
    );
};

export default Create;
