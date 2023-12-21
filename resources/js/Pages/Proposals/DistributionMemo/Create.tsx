import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { allFileType, useLoading } from "@/Modules/Common";
import {
    MemoStatus,
    TDataFormMemo,
    TDistributionMemoCreateProps,
} from "@/Modules/DistributionMemo";
import { useDidUpdateEffect } from "@/Utils/hooks";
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
import * as yup from "yup";
import { setAxiosServerError, useServerFormError } from "@/Utils/error";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import DistributionMemoProposalListInput from "@/Modules/DistributionMemo/Component/DistributionMemoProposalListInput";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import GhostContainer from "@/Components/Container/GhostContainer";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import Axios from "axios";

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

const Create = (props: TDistributionMemoCreateProps) => {
    const { isLoading: isAddLoading, setIsLoading: setIsAddLoading } =
        useLoading();
    const { isLoading: isDraftLoading, setIsLoading: setIsDraftLoading } =
        useLoading();

    const [form] = Form.useForm();
    const watchProposalArray = Form.useWatch("proposalArray", form);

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
            status: MemoStatus.Done,
        };

        Inertia.post(`${EndpointRoute.CreateDistributionMemo}`, updatedData, {
            onFinish: () => {
                setIsAddLoading(false);
            },
        });
    };

    const onDraft = async (isAutoSave = false) => {
        if (!isAutoSave) {
            form.validateFields();

            setIsDraftLoading(true);

            const data = form.getFieldsValue();

            const updatedData = {
                ...data,
                status: MemoStatus.DraftMemo,
            };

            await Inertia.post(
                `${EndpointRoute.CreateDistributionMemo}`,
                updatedData,
                {
                    onFinish: () => {
                        setIsDraftLoading(false);
                    },
                },
            );
        } else {
            setIsDraftLoading(true);
            const data = form.getFieldsValue();
            const updatedData = {
                ...data,
                status: MemoStatus.DraftMemo,
            };
            await Axios.post(
                EndpointRoute.CreateAutosaveDistributionMemo,
                updatedData,
            )
                .then((res) => {
                    Inertia.replace(
                        `${Route.CreateDistributionMemoAutosave}/${res.data.data.id}`,
                    );
                })
                .catch((err) => {
                    setIsDraftLoading(false);
                    setAxiosServerError(err.response, (key, obj) =>
                        form.setFields([
                            {
                                name: key,
                                errors: [obj.message],
                            },
                        ]),
                    );
                });
        }
    };

    const onSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    return (
        <>
            <Main title="Tambah Memo Penyaluran">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        {
                            label: "Daftar Memo penyaluran",
                            href: Route.DistributionMemo,
                        },
                        {
                            label: "Tambah Memo Penyaluran",
                            href: null,
                        },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        style={{ width: "100%", marginTop: "-16px" }}
                        layout="vertical"
                        onFinish={onSubmit}
                        disabled={isAddLoading || isDraftLoading}
                    >
                        <GhostContainer
                            title="Tambah Memo Penyaluran"
                            extra={
                                <Space direction="horizontal">
                                    <Button
                                        loading={isDraftLoading}
                                        type="dashed"
                                        onClick={() => onDraft(false)}
                                        size="large"
                                    >
                                        Draft
                                    </Button>
                                    <Button
                                        loading={isAddLoading}
                                        type="primary"
                                        onClick={onSubmit}
                                        size="large"
                                    >
                                        Kirim
                                    </Button>
                                </Space>
                            }
                        >
                            <Space
                                direction="vertical"
                                size="large"
                                style={{ display: "flex", width: "100%" }}
                            >
                                <BorderedContainer
                                    type="inner"
                                    title="Detail Pengajuan Legal Review"
                                    headStyle={{ display: "none" }}
                                >
                                    <Row gutter={30}>
                                        <Col span={24} lg={8}>
                                            <Form.Item
                                                rules={[yupSync("memo_number")]}
                                                name="memo_number"
                                                label="Nomor"
                                            >
                                                <Input
                                                    placeholder="Nomor"
                                                    onBlur={() => onDraft(true)}
                                                />
                                            </Form.Item>
                                        </Col>
                                        <Col span={24} lg={8}>
                                            <Form.Item
                                                rules={[yupSync("batch")]}
                                                name="batch"
                                                label="Tahapan"
                                            >
                                                <Input
                                                    placeholder="Tahapan"
                                                    onBlur={() => onDraft(true)}
                                                />
                                            </Form.Item>
                                        </Col>
                                        <Col span={24} lg={8}>
                                            <Form.Item
                                                rules={[yupSync("year")]}
                                                name="year"
                                                label="Tahun"
                                            >
                                                <InputNumber
                                                    placeholder="Tahun"
                                                    style={{ width: "100%" }}
                                                    onBlur={() => onDraft(true)}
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
                                                    onBlur={() => onDraft(true)}
                                                />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Row gutter={30}>
                                        <Col span={24}>
                                            <Row gutter={[0, 8]}>
                                                <Col
                                                    span={0}
                                                    lg={{ span: "auto" }}
                                                >
                                                    <Typography.Text
                                                        style={{
                                                            margin: "5px 1rem 5px 0",
                                                            whiteSpace:
                                                                "nowrap",
                                                            lineHeight: "40px",
                                                        }}
                                                    >
                                                        Final Lampiran Memo
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={24} lg={{ span: 0 }}>
                                                    <Typography.Text
                                                        style={{
                                                            margin: "5px 1rem 5px 0",
                                                            whiteSpace:
                                                                "nowrap",
                                                        }}
                                                    >
                                                        Final Lampiran Memo
                                                    </Typography.Text>
                                                </Col>
                                                <Col flex="auto">
                                                    <Form.Item
                                                        rules={[
                                                            yupSync(
                                                                "upload_file",
                                                            ),
                                                        ]}
                                                        name="upload_file"
                                                        style={{ flexGrow: 1 }}
                                                    >
                                                        <UploadTemplateInput
                                                            module="distribution-memo"
                                                            prefix="final"
                                                            fileVersion={1}
                                                            placeholder="Upload File"
                                                            accept={allFileType}
                                                            templateUrl={
                                                                props?.templateForm
                                                            }
                                                            onChange={() =>
                                                                onDraft(true)
                                                            }
                                                        />
                                                    </Form.Item>
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>
                                </BorderedContainer>

                                <Form.Item style={{ margin: 0 }}>
                                    <BorderedContainer
                                        type="inner"
                                        title="Daftar Proposal (Status Approve Proposal)"
                                        bodyStyle={{
                                            padding: "0",
                                        }}
                                        extra={
                                            <Form.Item
                                                validateStatus="success"
                                                style={{ margin: 0 }}
                                            >
                                                <Input.Search
                                                    placeholder="Cari"
                                                    onChange={(e) => {
                                                        onSearch(
                                                            e.target.value,
                                                        );
                                                    }}
                                                    style={{ width: 200 }}
                                                    size="large"
                                                />
                                            </Form.Item>
                                        }
                                    >
                                        <Form.Item
                                            noStyle
                                            rules={[yupSync("proposalArray")]}
                                            name="proposalArray"
                                        >
                                            <DistributionMemoProposalListInput
                                                proposalMemo={
                                                    props?.proposalMemo
                                                }
                                                onChange={() => onDraft(true)}
                                                onPagingChange={(
                                                    page,
                                                    pageSize,
                                                ) => {
                                                    Inertia.visit(
                                                        window.location
                                                            .pathname,
                                                        {
                                                            data: {
                                                                page: page,
                                                                per_page:
                                                                    pageSize,
                                                            },
                                                            preserveState: true,
                                                            preserveScroll:
                                                                true,
                                                            replace: true,
                                                        },
                                                    );
                                                }}
                                            />
                                        </Form.Item>
                                    </BorderedContainer>
                                </Form.Item>

                                <BorderedContainer
                                    type="inner"
                                    bodyStyle={{
                                        padding: "0",
                                    }}
                                    title="Daftar Proposal (Status Approve Proposal)"
                                >
                                    <DistributionMemoProposalRecap
                                        proposalMemo={{
                                            items: watchProposalArray || [],
                                        }}
                                    />
                                </BorderedContainer>
                            </Space>
                        </GhostContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default Create;
