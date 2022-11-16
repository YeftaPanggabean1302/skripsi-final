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
    TProposalMemo,
    TDistributionMemoUpdateProps,
} from "@/Modules/DistributionMemo";
import { TDataProposal } from "@/Modules/Proposals";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";
import { useForm } from "react-hook-form";

const Edit = (props: TDistributionMemoUpdateProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [selectedRows, setSelectedRows] = React.useState({
        items:
            props.proposalMemo.items.filter((proposal) => {
                return props?.choosenProposal.includes(proposal.id.toString());
            }) || [],
    });

    const { error } = props;

    const isRevision = props.memo.data.status !== MemoStatus.DraftMemo;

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
        getValues,
        watch,
        formState: { isValid },
    } = useForm<TDataFormMemo>({
        mode: "onChange",
        defaultValues: {
            ...props?.memo?.data,
            description: props?.memo?.data.description,
            upload_file: props?.memo?.data?.attachment,
        },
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

        Inertia.put(
            `${EndpointRoute.UpdateDistributionMemo}/${props.memo.data.id}`,
            updatedData,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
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

        Inertia.put(
            `${EndpointRoute.UpdateDistributionMemo}/${props.memo.data.id}`,
            updatedData,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    const onCancel = () => {
        Inertia.replace(`${Route.DistributionMemo}/${props.memo.data.id}`);
    };

    const title = `${isRevision ? "Revisi" : "Edit"} Memo Penyaluran`;
    const currentBreadcrumb = {
        label: title,
        href: `${Route.DistributionMemo}/${props.memo.data.id}/edit`,
    };

    return (
        <>
            <Main
                title={title}
                breadcrumbs={[
                    {
                        label: "Daftar Memo penyaluran",
                        href: Route.DistributionMemo,
                    },
                    {
                        label: "Detail Memo Penyaluran",
                        href: `${Route.DistributionMemo}/${props.memo?.data?.id}`,
                    },
                    currentBreadcrumb,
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
                                    {title}
                                </Typography.Title>
                                <Space direction="horizontal">
                                    <Button
                                        loading={isLoading}
                                        disabled={!isValid}
                                        type="default"
                                        onClick={isRevision ? onCancel : onSave}
                                        style={{ border: "1px solid #01048A" }}
                                    >
                                        {isRevision ? "Kembali" : "Simpan"}
                                    </Button>
                                    <Button
                                        disabled={
                                            !isValid ||
                                            selectedRows.items.length === 0
                                        }
                                        type="primary"
                                        onClick={onSubmit}
                                        style={{
                                            backgroundColor:
                                                !isValid ||
                                                selectedRows.items.length === 0
                                                    ? "inherit"
                                                    : "#01048A",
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
                                                initialValue={getValues(
                                                    "description",
                                                )}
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
                                        defaultFileList={[
                                            {
                                                uid: props?.memo?.data?.id.toString(),
                                                name: props?.memo?.data
                                                    ?.attachment,
                                                fileName:
                                                    props?.memo?.data
                                                        ?.attachment,
                                                status: "done",
                                                url: `/attachment/show/${props?.memo?.data?.attachment}`,
                                            },
                                        ]}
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

                    <DistributionMemoProposalList
                        proposalMemo={props?.proposalMemo}
                        showTitle={false}
                        rowSelection={{
                            type: "checkbox",
                            defaultSelectedRowKeys:
                                props?.choosenProposal || [],
                            onChange: (
                                selectedRowKeys: React.Key[],
                                selectedRows: TProposalMemo[],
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

                    <DistributionMemoProposalRecap
                        proposalMemo={selectedRows}
                    />
                </Form>
            </Main>
        </>
    );
};

export default Edit;
