import React, { useState } from "react";
import {
    Button,
    Row,
    Form,
    Space,
    Input,
    Col,
    TableColumnsType,
    TablePaginationConfig,
    notification,
} from "antd";
import { Inertia } from "@inertiajs/inertia";
import { docFileType, IPaginateResponse, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import { EndpointRoute, Route } from "@/Enums/Route";
import SelectTable from "@/Components/Form/Inputs/SelectTable";
import {
    TDataLegalReviewSubmissionDetail,
    TFormLegalReviewSubmission,
    TLegalReviewSubmissionTable,
} from "@/Modules/LegalReviewSubmission";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { TDataDraftPKS } from "@/Modules/DraftPKS";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { createYupSync, toCurrency } from "@/Utils/utils";
import * as yup from "yup";
import MainContent from "@/Components/Container/MainContent";
import GhostContainer from "@/Components/Container/GhostContainer";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import NProgress from "nprogress";
import Axios from "axios";

const schema: yup.SchemaOf<TFormLegalReviewSubmission> = yup.object().shape({
    submission_number: yup
        .string()
        .required("Field Nomor Pengajuan wajib diisi"),
    description: yup.string().required("Field Perihal wajib diisi"),
    upload_file: yup.string().nullable(),
    pks_ids: yup.array().nullable(),
});

const yupSync = createYupSync(schema);

interface IUpdateLegalReviewSubmissionProps {
    list_draft_pks: IPaginateResponse<TDataDraftPKS>;
    data: TDataLegalReviewSubmissionDetail;
    download_template_legal_review_submission: string;
}

const CreateAutoSavePage = (props: IUpdateLegalReviewSubmissionProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const queryParams = new URLSearchParams(window.location.search);
    const [form] = Form.useForm();

    const [filters, setFilters] = useState({
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleTableChange = (pagination: TablePaginationConfig) => {
        setFilters({
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
        handleDraft(true);
    };

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const columns: TableColumnsType<TLegalReviewSubmissionTable> =
        React.useMemo(
            () => [
                {
                    title: "Nomor Draft PKS",
                    key: "pks_number",
                    dataIndex: "pks_number",
                    sorter: true,
                },
                {
                    title: "Judul Proposal",
                    key: "proposal_title",
                    dataIndex: "proposal_title",
                    sorter: true,
                },
                {
                    title: "Sektor",
                    key: "proposal_sector_name",
                    dataIndex: "proposal_sector_name",
                    sorter: true,
                },
                {
                    title: "Jumlah (Rp)",
                    key: "proposal_approved_budget",
                    dataIndex: "proposal_approved_budget",
                    render: (value) => toCurrency(value),
                    sorter: true,
                },
                {
                    title: "Penerima Bantuan",
                    key: "beneficiary_company_name",
                    dataIndex: "beneficiary_company_name",
                    sorter: true,
                },
                {
                    title: "Wilayah (Kota)",
                    key: "proposal_location_city",
                    dataIndex: "proposal_location_city",
                    sorter: true,
                },
            ],
            [],
        );

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.put(
            `${EndpointRoute.LegalReviewSubmissionUpdate}/${props.data.id}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleDraft = async (isAutoSave = false) => {
        if (!isAutoSave) {
            await form.validateFields();

            setIsLoading(true);
            const data = form.getFieldsValue();
            Inertia.put(
                `${EndpointRoute.LegalReviewSubmissionUpdate}/${props.data.id}`,
                { ...data, is_draft: true },
                {
                    onFinish: () => {
                        setIsLoading(false);
                    },
                },
            );
        } else {
            NProgress.start();
            const data = form.getFieldsValue();

            await Axios.post(
                `${EndpointRoute.LegalReviewSubmissionCreateAutosave}`,
                { ...data, is_draft: true, id: props.data.id },
            )
                .then((res) => {
                    NProgress.done();
                    Inertia.replace(
                        `${Route.LegalReviewSubmissionCreateAutosave}/${res.data.data.id}`,
                    );
                })
                .catch((err) => {
                    NProgress.done();
                    notification["error"]({
                        message: "Error",
                        description: err.message,
                    });
                });
        }
    };

    return (
        <>
            <Main title="Tambah Pengajuan Legal Review">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        {
                            label: "DaftarPengajuan Legal Review",
                            href: Route.LegalReviewSubmission,
                        },
                        {
                            label: "Detail Pengajuan Legal Review",
                            href: `${Route.LegalReviewSubmission}/${props.data.id}`,
                        },
                        { label: "Tambah Pengajuan Legal Review", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        onFinish={onSubmit}
                        initialValues={{
                            submission_number: props.data.submission_number,
                            description: props.data.description,
                            upload_file: null,
                            pks_ids: props.data.legalReviewSubmissionPksUser,
                        }}
                        layout="vertical"
                    >
                        <GhostContainer
                            title="Tambah Pengajuan Legal Review"
                            extra={
                                <Space direction="horizontal">
                                    <Button
                                        loading={isLoading}
                                        onClick={() => handleDraft(false)}
                                    >
                                        Draft
                                    </Button>
                                    <Button
                                        loading={isLoading}
                                        type="primary"
                                        htmlType="submit"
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
                                        <Col span={24} md={{ span: 12 }}>
                                            <Form.Item
                                                name="submission_number"
                                                label="No. Pengajuan LR"
                                                rules={[
                                                    yupSync(
                                                        "submission_number",
                                                    ),
                                                ]}
                                            >
                                                <Input
                                                    onBlur={() =>
                                                        handleDraft(true)
                                                    }
                                                />
                                            </Form.Item>
                                            <Form.Item
                                                name="description"
                                                label="Perihal"
                                                rules={[yupSync("description")]}
                                            >
                                                <Input.TextArea
                                                    rows={4}
                                                    onBlur={() =>
                                                        handleDraft(true)
                                                    }
                                                />
                                            </Form.Item>
                                            <Form.Item
                                                name="upload_file"
                                                label="Lampiran Pengajuan Legal Review"
                                                rules={[yupSync("upload_file")]}
                                            >
                                                <UploadTemplateInput
                                                    accept={docFileType}
                                                    module="legal-review-submission"
                                                    prefix="attachment"
                                                    error=""
                                                    label=""
                                                    placeholder="Tambah File"
                                                    {...(props.data
                                                        .attachment_sheets[0]
                                                        ?.upload_file && {
                                                        defaultFileList: [
                                                            {
                                                                name: props.data
                                                                    .attachment_sheets[0]
                                                                    ?.upload_file,
                                                                url: props.data
                                                                    .attachment_sheets[0]
                                                                    ?.upload_file_url,
                                                                uid: props.data
                                                                    .attachment_sheets[0]
                                                                    ?.upload_file,
                                                            },
                                                        ],
                                                    })}
                                                    onChange={() =>
                                                        handleDraft(true)
                                                    }
                                                    help={undefined}
                                                    style={{ margin: 0 }}
                                                    templateUrl={
                                                        props.download_template_legal_review_submission
                                                    }
                                                />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                </BorderedContainer>

                                <Form.Item style={{ margin: 0 }}>
                                    <BorderedContainer
                                        type="inner"
                                        bodyStyle={{ padding: 0 }}
                                        title="Daftar Proposal (Status Draft PKS)"
                                    >
                                        <Form.Item
                                            noStyle
                                            name="pks_ids"
                                            rules={[yupSync("pks_ids")]}
                                        >
                                            <SelectTable
                                                className="card-table"
                                                columns={columns}
                                                dataSource={props.list_draft_pks.items.map(
                                                    (draftPKS) => ({
                                                        key: draftPKS.id,
                                                        ...draftPKS,
                                                    }),
                                                )}
                                                onTableChange={
                                                    handleTableChange
                                                }
                                                pagination={{
                                                    current:
                                                        props.list_draft_pks
                                                            .meta.page,
                                                    pageSize:
                                                        props.list_draft_pks
                                                            .meta.perPage,
                                                    total: props.list_draft_pks
                                                        .meta.total,
                                                    pageSizeOptions: [
                                                        props.list_draft_pks
                                                            .meta.perPage,
                                                    ],
                                                    showSizeChanger: true,
                                                }}
                                                onChange={(value) => {
                                                    form.setFieldsValue({
                                                        pks_ids: value,
                                                    });
                                                    handleDraft(true);
                                                }}
                                            />
                                        </Form.Item>
                                    </BorderedContainer>
                                </Form.Item>
                            </Space>
                        </GhostContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default CreateAutoSavePage;
