import {
    Button,
    Col,
    Form,
    Input,
    Row,
    Select,
    Space,
    TableColumnsType,
    TablePaginationConfig,
    Typography,
} from "antd";
import React, { useEffect, useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import * as yup from "yup";

import { Main } from "@/Layouts/Main";

import { EndpointRoute, Route } from "@/Enums/Route";
import {
    allFileType,
    docFileType,
    IPaginateResponse,
    useLoading,
} from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import {
    DraftPKSStatus,
    TCreateDraftPKS,
    TDataDetailDraftPKS,
    TDraftPKSDocument,
} from "@/Modules/DraftPKS";
import Axios from "axios";
import { createYupSync } from "@/Utils/utils";
import { PlusOutlined } from "@ant-design/icons";
import SelectTable from "@/Components/Form/Inputs/SelectTable";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { useDidUpdateEffect } from "@/Utils/hooks";
import MainContent from "@/Components/Container/MainContent";
import GhostContainer from "@/Components/Container/GhostContainer";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import ActionBeneficiaryDocument from "@/Components/DataTable/ActionBeneficiaryDocument";
import { debounce } from "@/Utils/debounce";
import NProgress from "nprogress";

const schema: yup.SchemaOf<TCreateDraftPKS> = yup.object().shape({
    pks_number: yup.string(),
    description: yup.string().required("Field Tentang wajib diisi"),
    proposal_id: yup.number().required("Field Proposal wajib diisi"),
    upload_file: yup.string().nullable(),
    support_document_ids: yup.array().test({
        message: "Support document wajib dipilih",
        test: (arr) => {
            return !!arr?.length;
        },
    }),
});

const yupSync = createYupSync(schema);

interface IEditDraftPKS {
    data: TDataDetailDraftPKS;
    list_beneficiary_documents: IPaginateResponse<TDraftPKSDocument>;
    beneficiary_company_name?: string;
    download_template_pks?: string;
    beneficiary_id?: string;
}

const EditDraftPKS = (props: IEditDraftPKS): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const queryParams = new URLSearchParams(window.location.search);

    const [form] = Form.useForm();
    const [proposals, setProposals] = useState([
        { label: props.data.proposal_label, value: props.data.proposal_value },
    ]);
    const [filters, setFilters] = useState({
        proposal_id:
            parseInt(queryParams.get("proposal_id")) ||
            props.data.proposal_value,
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleTableChange = (pagination: TablePaginationConfig) => {
        setFilters({
            ...filters,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const columns: TableColumnsType<TDraftPKSDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "support_documents_name",
                key: "support_documents_name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.support_documents_name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Link
                        italic
                        style={{
                            color: "#007AA9",
                        }}
                        href={record.attachment.upload_file_url}
                        target="_blank"
                    >
                        {record.attachment.upload_file}
                    </Typography.Link>
                ),
            },
            {
                title: "Aksi",
                dataIndex: "",
                key: "x",
                render: (value, record, i) => (
                    <ActionBeneficiaryDocument
                        record={record}
                        key={i}
                        beneficiaryId={props.data.beneficiary_id}
                        module="draft_pks_id"
                        moduleId={props.data.id}
                        moduleRoute={Route.DraftPKS}
                    />
                ),
            },
        ],
        [],
    );

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, (key, obj) =>
            form.setFields([
                {
                    name: key,
                    errors: [obj.message],
                },
            ]),
        );
    });

    const handleSubmit = (pks) => {
        setIsLoading(true);
        return Inertia.put(
            `${EndpointRoute.UpdateDraftPKS}/${props.data.id}`,
            pks,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const handleDraft = async () => {
        await form.validateFields();
        const pks = form.getFieldsValue();

        setIsLoading(true);
        return Inertia.put(
            `${EndpointRoute.UpdateDraftPKS}/${props.data.id}`,
            {
                ...pks,
                is_draft: true,
            },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const handleSearchProposal = (keyword?: string) => {
        Axios.post(
            `${EndpointRoute.SelectOptionsProposalsBeneficiaryDocument}`,
            {
                keyword: keyword,
                columns: "proposal_number",
            },
        ).then((res) => {
            setProposals(res.data.data);
        });
    };

    useEffect(() => {
        if (props.data.status === DraftPKSStatus.DRAFT) {
            handleSearchProposal();
        }
    }, []);

    const handleSelectProposal = (id: number) => {
        setFilters({
            ...filters,
            proposal_id: id,
        });
        autoSaveDraft();
    };

    const autoSaveDraft = debounce(async () => {
        const pks = form.getFieldsValue();
        NProgress.start();
        await Axios.post(`${EndpointRoute.AutoSaveDraftPKS}`, {
            id: props.data.id,
            ...pks,
            is_draft: true,
        }).then(() => {
            NProgress.done();
        });
    }, 500);

    const handleDescriptionBlur = async () => {
        await form.validateFields(["description"]);
        autoSaveDraft();
    };
    return (
        <Main title="Draft Perjanjian Kerja Sama (PKS)">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar Draft Perjanjian Kerja Sama (PKS)",
                        href: Route.DraftPKS,
                    },
                    {
                        label: "Detail Draft PKS",
                        href: `${Route.DraftPKS}/${props.data.id}`,
                    },
                    {
                        label: "Edit Draft PKS",
                        href: null,
                    },
                ]}
            >
                <Form
                    colon={false}
                    form={form}
                    style={{ marginTop: "-16px" }}
                    onFinish={handleSubmit}
                    initialValues={{
                        pks_number: props.data.pks_number,
                        description: props.data.description,
                        proposal_id: props.data.proposal_value,
                        upload_file: null,
                        support_document_ids:
                            props.data.beneficiary_document_ids,
                    }}
                    layout="vertical"
                >
                    <GhostContainer
                        title="Edit Draft Perjanjian Kerja Sama (PKS)"
                        extra={
                            <Space direction="horizontal">
                                <Button
                                    loading={isLoading}
                                    type="dashed"
                                    onClick={handleDraft}
                                    size="large"
                                >
                                    Draft
                                </Button>
                                <Button
                                    loading={isLoading}
                                    type="primary"
                                    htmlType="submit"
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
                                title="Detail Draft PKS"
                                headStyle={{ display: "none" }}
                            >
                                <Row gutter={30}>
                                    <Col span={24} md={{ span: 12 }}>
                                        <Form.Item
                                            name="pks_number"
                                            label="Nomor"
                                            rules={[yupSync("pks_number")]}
                                        >
                                            <Input
                                                placeholder="436/PKS/WR III/UI/2021"
                                                onBlur={handleDescriptionBlur}
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            name="proposal_id"
                                            label="Nomor - Judul Proposal"
                                            rules={[yupSync("proposal_id")]}
                                        >
                                            <Select
                                                showSearch
                                                placeholder="Pilih proposal"
                                                optionFilterProp="label"
                                                onSearch={handleSearchProposal}
                                                onSelect={handleSelectProposal}
                                                options={proposals}
                                            />
                                        </Form.Item>
                                        <Form.Item label="Penerima Bantuan">
                                            <Input
                                                value={
                                                    props.beneficiary_company_name
                                                }
                                                disabled
                                            />
                                        </Form.Item>
                                    </Col>

                                    <Col span={24} md={{ span: 12 }}>
                                        <Form.Item
                                            name="description"
                                            label="Tentang"
                                            rules={[yupSync("description")]}
                                        >
                                            <Input.TextArea
                                                onBlur={handleDescriptionBlur}
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            name="upload_file"
                                            label="Lampiran Draft PKS"
                                            rules={[yupSync("upload_file")]}
                                        >
                                            <UploadTemplateInput
                                                accept={allFileType}
                                                module="draft-pks"
                                                prefix="attachment"
                                                error=""
                                                label=""
                                                placeholder="Tambah File"
                                                onChange={() => {
                                                    autoSaveDraft();
                                                }}
                                                {...(props.data
                                                    .attachment_sheets.length >
                                                    0 && {
                                                    defaultFileList: [
                                                        {
                                                            name:
                                                                props.data
                                                                    .attachment_sheets
                                                                    ?.length &&
                                                                props.data
                                                                    .attachment_sheets[
                                                                    props.data
                                                                        .attachment_sheets
                                                                        ?.length -
                                                                        1
                                                                ]?.upload_file,
                                                            uid:
                                                                props.data
                                                                    .attachment_sheets
                                                                    ?.length &&
                                                                props.data
                                                                    .attachment_sheets[
                                                                    props.data
                                                                        .attachment_sheets
                                                                        ?.length -
                                                                        1
                                                                ]?.upload_file,
                                                            preview:
                                                                props.data
                                                                    .attachment_sheets
                                                                    ?.length &&
                                                                props.data
                                                                    .attachment_sheets[
                                                                    props.data
                                                                        .attachment_sheets
                                                                        ?.length -
                                                                        1
                                                                ]?.upload_file,
                                                            url:
                                                                props.data
                                                                    .attachment_sheets
                                                                    ?.length &&
                                                                props.data
                                                                    .attachment_sheets[
                                                                    props.data
                                                                        .attachment_sheets
                                                                        ?.length -
                                                                        1
                                                                ]?.upload_file,
                                                        },
                                                    ],
                                                })}
                                                templateUrl={
                                                    props.download_template_pks
                                                }
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </BorderedContainer>
                            <BorderedContainer
                                type="inner"
                                title="Daftar Dokumen Pendukung"
                                bodyStyle={{ padding: 0 }}
                                extra={
                                    <Button
                                        type="primary"
                                        disabled={!props.beneficiary_id}
                                        onClick={() => {
                                            autoSaveDraft();
                                            Inertia.visit(
                                                `${Route.DraftPKS}/beneficiaries/${props.beneficiary_id}/add-document?draft_pks_id=${props.data.id}`,
                                            );
                                        }}
                                    >
                                        <PlusOutlined className="data-table-menu__add-button__icon" />
                                        Tambah Dokumen
                                    </Button>
                                }
                            >
                                <Form.Item
                                    name="support_document_ids"
                                    rules={[yupSync("support_document_ids")]}
                                >
                                    <SelectTable
                                        value={
                                            props.data.beneficiary_document_ids
                                        }
                                        className="card-table"
                                        columns={columns}
                                        dataSource={props.list_beneficiary_documents.items.map(
                                            (doc) => ({
                                                key: doc.beneficiary_documents_id,
                                                ...doc,
                                            }),
                                        )}
                                        onTableChange={handleTableChange}
                                        pagination={{
                                            current:
                                                props.list_beneficiary_documents
                                                    .meta.page,
                                            pageSize:
                                                props.list_beneficiary_documents
                                                    .meta.perPage,
                                            total: props
                                                .list_beneficiary_documents.meta
                                                .total,
                                            pageSizeOptions: [
                                                props.list_beneficiary_documents
                                                    .meta.perPage,
                                            ],
                                            showSizeChanger: true,
                                        }}
                                    />
                                </Form.Item>
                            </BorderedContainer>
                        </Space>
                    </GhostContainer>
                </Form>
            </MainContent>
        </Main>
    );
};

export default EditDraftPKS;
