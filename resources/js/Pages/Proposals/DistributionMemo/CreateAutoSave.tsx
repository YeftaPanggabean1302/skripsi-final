import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { allFileType, useLoading } from "@/Modules/Common";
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
import { setAxiosServerError, useServerFormError } from "@/Utils/error";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import DistributionMemoProposalListInput from "@/Modules/DistributionMemo/Component/DistributionMemoProposalListInput";
import MainContent from "@/Components/Container/MainContent";
import GhostContainer from "@/Components/Container/GhostContainer";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import NProgress from "nprogress";
import Axios from "axios";
import { debounce } from "../../../Utils/debounce";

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

const CreateAutoSavePage = (props: TDistributionMemoUpdateProps) => {
    const { isLoading: isAddLoading, setIsLoading: setIsAddLoading } =
        useLoading();
    const { isLoading: isDraftLoading, setIsLoading: setIsDraftLoading } =
        useLoading();

    const [form] = Form.useForm();
    const watchProposalArray = Form.useWatch("proposalArray", form);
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
            status: MemoStatus.Done,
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

    const onDraft = debounce(async (isAutoSave = false) => {
        if (!isAutoSave) {
            form.validateFields();

            setIsDraftLoading(true);

            const data = form.getFieldsValue();

            const updatedData = {
                ...data,
                status: MemoStatus.DraftMemo,
            };

            await Inertia.put(
                `${EndpointRoute.UpdateDistributionMemo}/${props.memo.data.id}`,
                updatedData,
                {
                    onFinish: () => {
                        setIsDraftLoading(false);
                    },
                },
            );
        } else {
            NProgress.start();
            const data = form.getFieldsValue();

            await Axios.post(
                `${EndpointRoute.CreateAutosaveDistributionMemo}`,
                {
                    id: props.memo.data.id,
                    ...data,
                    status: MemoStatus.DraftMemo,
                },
            )
                .then(() => {
                    NProgress.done();
                })
                .catch((err) => {
                    setIsDraftLoading(false);
                    NProgress.done();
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
    }, 500);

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
                            label: "Detail Memo Penyaluran",
                            href: `${Route.DistributionMemo}/${props.memo?.data?.id}`,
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
                        style={{ marginTop: "-16px" }}
                        layout="vertical"
                        initialValues={{
                            ...props?.memo?.data,
                            description: props?.memo?.data.description,
                            upload_file: props?.memo?.data?.attachment,
                            proposalArray: props?.proposalMemoExists,
                        }}
                        disabled={isAddLoading || isDraftLoading}
                    >
                        <GhostContainer
                            title="Tambah Memo Penyaluran"
                            extra={
                                <Space direction="horizontal">
                                    <Button
                                        loading={isDraftLoading}
                                        type="default"
                                        onClick={() => onDraft(false)}
                                        style={{
                                            border: "1px solid #007AA9",
                                        }}
                                    >
                                        {isRevision ? "Batal" : "Draft"}
                                    </Button>
                                    <Button
                                        loading={isAddLoading}
                                        type="primary"
                                        onClick={onSubmit}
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
                                    title="Informasi Memo Penyaluran"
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
                                                            {...(props?.memo
                                                                ?.data
                                                                ?.attachment && {
                                                                defaultFileList:
                                                                    [
                                                                        {
                                                                            uid: props?.memo?.data?.id?.toFixed(),
                                                                            name: props
                                                                                ?.memo
                                                                                ?.data
                                                                                ?.attachment,
                                                                            preview:
                                                                                props
                                                                                    ?.memo
                                                                                    ?.data
                                                                                    ?.attachment_url,
                                                                            url: props
                                                                                ?.memo
                                                                                ?.data
                                                                                ?.attachment_url,
                                                                        },
                                                                    ],
                                                            })}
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

                                {props.memo.data.status ===
                                    MemoStatus.DraftMemo && (
                                    <>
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
                                                                    e.target
                                                                        .value,
                                                                );
                                                            }}
                                                            style={{
                                                                width: 200,
                                                            }}
                                                            size="large"
                                                        />
                                                    </Form.Item>
                                                }
                                            >
                                                <Form.Item
                                                    noStyle
                                                    rules={[
                                                        yupSync(
                                                            "proposalArray",
                                                        ),
                                                    ]}
                                                    name="proposalArray"
                                                >
                                                    <DistributionMemoProposalListInput
                                                        proposalMemo={
                                                            props?.proposalMemo
                                                        }
                                                        valueExists={props.choosenProposal
                                                            .toString()
                                                            .split(",")
                                                            .map((item) =>
                                                                item.toString(),
                                                            )}
                                                        onChange={() =>
                                                            onDraft(true)
                                                        }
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
                                                                    preserveState:
                                                                        true,
                                                                    preserveScroll:
                                                                        true,
                                                                    replace:
                                                                        true,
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
                                                    items:
                                                        watchProposalArray ||
                                                        [],
                                                }}
                                            />
                                        </BorderedContainer>
                                    </>
                                )}
                            </Space>
                        </GhostContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default CreateAutoSavePage;
