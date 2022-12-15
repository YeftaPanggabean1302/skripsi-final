import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { docFileType, useLoading } from "@/Modules/Common";
import {
    MemoStatus,
    TDataFormMemo,
    TDistributionMemoUpdateProps,
} from "@/Modules/DistributionMemo";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { createYupSync } from "@/Utils/utils";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Col,
    Form,
    Input,
    InputNumber,
    Row,
    Space,
    Typography,
} from "antd";
import React from "react";
import { useServerFormError } from "@/Utils/error";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import DistributionMemoProposalListInput from "@/Modules/DistributionMemo/Component/DistributionMemoProposalListInput";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TDataFormMemo> = yup.object().shape({
    memo_number: yup.string().required("Field nomor wajib diisi"),
    batch: yup.string().required("Field tahapan wajib diisi"),
    year: yup.string().required("Field tahun Wajib diisi"),
    description: yup.string().required("Field perihal wajib diisi"),
    proposalArray: yup
        .array()
        .of(
            yup.object().shape({
                id_proposal: yup.number(),
                total: yup.number(),
            }),
        )
        .test({
            message: "Proposal wajib dipilih",
            test: (arr) => {
                return !!arr?.length;
            },
        }),
    upload_file: yup.string().required("Field lampiran wajib diisi"),
});

const yupSync = createYupSync(schema);

const Edit = (props: TDistributionMemoUpdateProps) => {
    const { isLoading: isAddLoading, setIsLoading: setIsAddLoading } =
        useLoading();
    const { isLoading: isDraftLoading, setIsLoading: setIsDraftLoading } =
        useLoading();

    const [form] = Form.useForm();
    const watchProposalArray = Form.useWatch("proposalArray", form);
    const watchBatch = Form.useWatch("batch", form);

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

    useServerFormError(form);

    const onSubmit = async () => {
        await form.validateFields();

        setIsAddLoading(true);

        const data = form.getFieldsValue();

        const updatedData = {
            ...data,
            status: MemoStatus.NeedApproval,
        };

        Inertia.put(
            `${EndpointRoute.UpdateDistributionMemo}/${props.memo.data.id}`,
            updatedData,
            {
                onFinish: () => {
                    setIsAddLoading(false);
                },
            },
        );
    };

    const onDraft = async () => {
        await form.validateFields();

        setIsDraftLoading(true);

        const data = form.getFieldsValue();

        const updatedData: any = {
            ...data,
            status: MemoStatus.DraftMemo,
        };

        Inertia.put(
            `${EndpointRoute.UpdateDistributionMemo}/${props.memo.data.id}`,
            updatedData,
            {
                onFinish: () => {
                    setIsDraftLoading(false);
                },
            },
        );
    };

    const onCancel = () => {
        Inertia.replace(`${Route.DistributionMemo}/${props.memo.data.id}`);
    };

    const onSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const title = `${isRevision ? "Revisi" : "Edit"} Memo Penyaluran`;
    const currentBreadcrumb = {
        label: title,
        href: `${Route.DistributionMemo}/${props.memo.data.id}/edit`,
    };

    return (
        <>
            <Main title={title}>
                <MainContent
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
                        form={form}
                        colon={false}
                        style={{ width: "100%", marginTop: "2rem" }}
                        layout="vertical"
                        initialValues={{
                            ...props?.memo?.data,
                            description: props?.memo?.data.description,
                            upload_file: props?.memo?.data?.attachment,
                        }}
                        disabled={isAddLoading || isDraftLoading}
                    >
                        <BoxContainer
                            title={
                                <Row align="middle" justify="space-between">
                                    <Typography.Title
                                        style={{ color: "white" }}
                                        level={5}
                                    >
                                        {title}
                                    </Typography.Title>

                                    <Space direction="horizontal">
                                        <Button
                                            loading={isDraftLoading}
                                            type="default"
                                            onClick={
                                                isRevision ? onCancel : onDraft
                                            }
                                            style={{
                                                border: "1px solid #01048A",
                                            }}
                                        >
                                            {isRevision ? "Kembali" : "Simpan"}
                                        </Button>
                                        <Button
                                            loading={isAddLoading}
                                            type="primary"
                                            onClick={onSubmit}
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
                                        <Form.Item
                                            rules={[yupSync("memo_number")]}
                                            name="memo_number"
                                            label="Nomor"
                                        >
                                            <Input placeholder="Nomor" />
                                        </Form.Item>
                                    </Col>
                                    <Col span={8}>
                                        <Form.Item
                                            rules={[yupSync("batch")]}
                                            name="batch"
                                            label="Tahapan"
                                        >
                                            <Input placeholder="Tahapan" />
                                        </Form.Item>
                                    </Col>
                                    <Col span={8}>
                                        <Form.Item
                                            rules={[yupSync("year")]}
                                            name="year"
                                            label="Tahun"
                                        >
                                            <InputNumber
                                                placeholder="Tahun"
                                                style={{ width: "100%" }}
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                                <Row gutter={30}>
                                    <Col span={24}>
                                        <Form.Item
                                            rules={[yupSync("description")]}
                                            name="description"
                                            label="Perihal"
                                        >
                                            <Input.TextArea
                                                rows={3}
                                                placeholder="Perihal"
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                                <Row gutter={30}>
                                    <Col span={24}>
                                        <div style={{ display: "flex" }}>
                                            <Typography.Text
                                                style={{
                                                    margin: "5px 1rem 5px 0",
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                Lampiran Memo
                                            </Typography.Text>
                                            <Form.Item
                                                rules={[yupSync("upload_file")]}
                                                name="upload_file"
                                            >
                                                <UploadTemplateInput
                                                    module="distribution-memos"
                                                    prefix={watchBatch}
                                                    fileVersion={1}
                                                    placeholder="Tambah File"
                                                    accept={docFileType}
                                                    defaultFileList={[
                                                        {
                                                            uid: props?.memo?.data?.id?.toFixed(),
                                                            name: props?.memo
                                                                ?.data
                                                                ?.attachment,
                                                        },
                                                    ]}
                                                />
                                            </Form.Item>
                                        </div>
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
                                            style={{
                                                marginBottom: 0,
                                                color: "white",
                                            }}
                                        >
                                            Daftar Proposal (Status Approve
                                            Proposal)
                                        </Typography.Title>
                                    </Col>
                                    <Col>
                                        <Input.Search
                                            placeholder="Cari"
                                            onChange={(e) => {
                                                onSearch(e.target.value);
                                            }}
                                            style={{ width: 200 }}
                                            size="large"
                                        />
                                    </Col>
                                </Row>
                            }
                        >
                            <Form.Item
                                rules={[yupSync("proposalArray")]}
                                name="proposalArray"
                            >
                                <DistributionMemoProposalListInput
                                    proposalMemo={props?.proposalMemo}
                                />
                            </Form.Item>
                        </BoxContainer>

                        <DistributionMemoProposalRecap
                            proposalMemo={{
                                items: watchProposalArray || [],
                            }}
                        />
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default Edit;
