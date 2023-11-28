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
import { docFileType, IPaginateResponse, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import Axios from "axios";
import { createYupSync } from "@/Utils/utils";
import {
    DraftPKSProposal,
    TCreateDraftPKS,
    TDataDetailDraftPKS,
    TDraftPKSDocument,
} from "@/Modules/DraftPKS";
import { Link } from "@inertiajs/inertia-react";
import { PlusOutlined } from "@ant-design/icons";
import SelectTable from "@/Components/Form/Inputs/SelectTable";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { useDidUpdateEffect } from "@/Utils/hooks";
import MainContent from "@/Components/Container/MainContent";
import GhostContainer from "@/Components/Container/GhostContainer";
import BorderedContainer from "@/Components/Container/BorderedContainer";

interface ICreateDraftPKS {
    list_beneficiary_documents: IPaginateResponse<DraftPKSProposal>;
    beneficiary_company_name?: string;
    beneficiary_id?: string;
    download_template_pks?: string;
}

const schema: yup.SchemaOf<TCreateDraftPKS> = yup.object().shape({
    pks_number: yup.string(),
    description: yup.string(),
    proposal_id: yup.number(),
    upload_file: yup.string(),
    support_document_ids: yup.array(),
});

const yupSync = createYupSync(schema);

const CreateDraftPKS = (props: ICreateDraftPKS): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();

    const queryParams = new URLSearchParams(window.location.search);
    const queryProposalId = queryParams.get("proposal_id");

    const [form] = Form.useForm();
    const [proposals, setProposals] = useState();
    const [idPKS, setIdPKS] = useState(0);

    const [filters, setFilters] = useState({
        proposal_id: parseInt(queryParams.get("proposal_id")),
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
                dataIndex: "name",
                key: "name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#007AA9",
                        }}
                    >
                        {record.attachment}
                    </Typography.Text>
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
        return Inertia.post(EndpointRoute.CreateDraftPKS, pks, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const handleDraft = async () => {
        await form.validateFields();
        const pks = form.getFieldsValue();

        setIsLoading(true);
        return Inertia.post(
            EndpointRoute.CreateDraftPKS,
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

    const autoSaveDraft = async () => {
        const pks = form.getFieldsValue();

        setIsLoading(true);

        Axios.post(`${EndpointRoute.AutoSaveDraftPKS}`, {
            id: idPKS,
            ...pks,
            is_draft: true,
        }).then((res) => {
            setIsLoading(false);

            setIdPKS(res.data.data.id);

            Inertia.replace(
                `${Route.CreateDraftPKSAutosave}/${res.data.data.id}`,
            );
        });
    };

    const handleSearchProposal = (keyword?: string) => {
        Axios.post(`${EndpointRoute.SelectOptionsProposalsFpkkApproved}`, {
            keyword: keyword,
            columns: "proposal_number",
        }).then((res) => {
            setProposals(res.data.data);
        });
    };

    const handleSelectProposal = (id: number) => {
        setFilters({
            ...filters,
            proposal_id: id,
        });

        autoSaveDraft();
    };

    useEffect(() => {
        handleSearchProposal();
    }, []);

    const handleDescriptionBlur = async () => {
        await form.validateFields(["description"]);
        autoSaveDraft();
    };

    return (
        <Main title="Draft Perjanjian Kerjasama">
            <MainContent
                breadcrumbs={[
                    {
                        label: "PKS",
                        href: null,
                    },
                    {
                        label: "Daftar Draft Perjanjian Kerjasama (PKS)",
                        href: Route.DraftPKS,
                    },
                    {
                        label: "Tambah Draft PKS",
                        href: Route.CreateDraftPKS,
                    },
                ]}
            >
                <Form
                    colon={false}
                    form={form}
                    style={{ marginTop: "-16px" }}
                    onFinish={handleSubmit}
                    layout="vertical"
                    initialValues={{
                        proposal_id:
                            !isNaN(+queryProposalId) && !!queryProposalId
                                ? Number(queryProposalId)
                                : undefined,
                    }}
                >
                    <GhostContainer
                        title="Tambah Draft Perjanjian Kerjasama (PKS)"
                        extra={
                            <Space direction="horizontal">
                                <Button
                                    type="dashed"
                                    loading={isLoading}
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
                                            label="Nomor/Judul Proposal"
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
                                                accept={docFileType}
                                                module="draft-pks"
                                                prefix="attachment"
                                                error=""
                                                label=""
                                                placeholder="Tambah File"
                                                templateUrl={
                                                    props.download_template_pks
                                                }
                                                onChange={() => {
                                                    autoSaveDraft();
                                                }}
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </BorderedContainer>

                            <BorderedContainer
                                type="inner"
                                bodyStyle={{ padding: 0 }}
                                title="Daftar Dokumen Pendukung"
                                extra={
                                    <Button
                                        type="primary"
                                        disabled={!props.beneficiary_id}
                                    >
                                        <Link
                                            href={`${Route.DraftPKS}/beneficiaries/${props.beneficiary_id}/add-document?draft_pks_id=${idPKS}`}
                                        >
                                            <PlusOutlined className="data-table-menu__add-button__icon" />
                                            Tambah Dokumen
                                        </Link>
                                    </Button>
                                }
                            >
                                <Form.Item
                                    name="support_document_ids"
                                    rules={[yupSync("support_document_ids")]}
                                >
                                    <SelectTable
                                        className="card-table"
                                        columns={columns}
                                        dataSource={props.list_beneficiary_documents.items.map(
                                            (doc) => ({
                                                key: doc.beneficiary_documents_id,
                                                name: doc.support_documents_name,
                                                attachment:
                                                    doc.attachment?.upload_file,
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

export default CreateDraftPKS;
