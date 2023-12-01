/* eslint-disable @typescript-eslint/naming-convention */
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Col,
    Divider,
    Form,
    Input,
    Modal,
    Row,
    Select,
    Space,
    TableColumnsType,
    TablePaginationConfig,
    Typography,
    notification,
} from "antd";
import React, { useState } from "react";
import * as yup from "yup";

import { Main } from "@/Layouts/Main";
import SelectTable from "@/Components/Form/Inputs/SelectTable";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { docFileType, IPaginateResponse, useLoading } from "@/Modules/Common";
import {
    DraftPKSProposal,
    TCreateDraftPKS,
    TDataDetailDraftPKS,
    TDraftPKSDocument,
} from "@/Modules/DraftPKS";
import { setServerError, useServerError } from "@/Utils/error";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { createYupSync } from "@/Utils/utils";
import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import { InertiaLink, Link } from "@inertiajs/inertia-react";
import Axios from "axios";
import { PKSStatus } from "@/Modules/PKS";
import MainContent from "@/Components/Container/MainContent";
import GhostContainer from "@/Components/Container/GhostContainer";
import BorderedContainer from "@/Components/Container/BorderedContainer";

const schema: yup.SchemaOf<TCreateDraftPKS> = yup.object().shape({
    pks_status: yup.string(),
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

interface TEditPKS {
    data: TDataDetailDraftPKS;
    list_beneficiary_documents: IPaginateResponse<DraftPKSProposal>;
    beneficiary_company_name?: string;
    download_template_pks?: string;
}

const EditPKS = (props: TEditPKS): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const queryParams = new URLSearchParams(window.location.search);

    const isFeedback = props.data.status === PKSStatus.FeedbackPKS;
    const isDraft = props.data.status === PKSStatus.DraftPKS;
    const isProcess = props.data.status === PKSStatus.ProcessUpdatePKS;
    const isStrictEdit = !isFeedback && !isDraft && !isProcess;
    const isProcessEdit = (!isFeedback && !isDraft) || isProcess;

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
            {
                title: "Aksi",
                dataIndex: "",
                key: "x",
                render: (_, record, i) => (
                    <>
                        {!isStrictEdit && (
                            <Space key={i} split={<Divider type="vertical" />}>
                                <InertiaLink
                                    href={`${Route.PKS}/beneficiaries/${props.data.beneficiary_id}/edit-document/${record.support_document_id}?pks_id=${props.data.id}&beneficiary_document_id=${record.beneficiary_documents_id}`}
                                >
                                    <Typography.Text
                                        style={{
                                            color: "var(--blue-primary-5)",
                                        }}
                                    >
                                        Edit
                                    </Typography.Text>
                                </InertiaLink>
                                <Button
                                    type="link"
                                    style={{
                                        height: 0,
                                        padding: 0,
                                        fontSize: "12px",
                                        outline: "none",
                                        border: "none",
                                    }}
                                    onClick={(e) =>
                                        handleDeleteDocumentInRowTable(
                                            e,
                                            record,
                                        )
                                    }
                                >
                                    <Typography.Text type="danger">
                                        Hapus
                                    </Typography.Text>
                                </Button>
                            </Space>
                        )}
                    </>
                ),
            },
        ],
        [],
    );

    const handleDeleteDocumentInRowTable = (
        e: React.MouseEvent<HTMLElement>,
        record: TDraftPKSDocument,
    ) => {
        e.preventDefault();
        Modal.confirm({
            title: "Anda yakin ingin menghapus dokumen ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Ya",
            okType: "primary",
            cancelText: "Tidak",
            centered: true,
            onOk() {
                Inertia.delete(
                    `${EndpointRoute.CreateBeneficiaryDocument}/${props.data.beneficiary_id}/detach_document/${record.support_document_id}?pks_id=${props.data.id}&beneficiary_document_id=${record.beneficiary_documents_id}`,
                    {
                        onError: (err) => {
                            notification["error"]({
                                message: "Error",
                                description: err.message,
                            });
                        },
                    },
                );
            },
        });
    };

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
        return Inertia.put(`${EndpointRoute.UpdatePKS}/${props.data.id}`, pks, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const handleDraft = async () => {
        await form.validateFields();
        const pks = form.getFieldsValue();

        setIsLoading(true);
        return Inertia.put(
            `${EndpointRoute.UpdatePKS}/${props.data.id}`,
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

    const handleSearchProposal = (keyword: string) => {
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

    const handleSelectProposal = (id: number) => {
        setFilters({
            ...filters,
            proposal_id: id,
        });
    };

    return (
        <Main title="Perjanjian Kerjasama">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: `${isFeedback ? "Revisi PKS" : "Edit PKS"}`,
                        href: null,
                    },
                ]}
            >
                <Form
                    colon={false}
                    style={{ marginTop: "-16px" }}
                    form={form}
                    onFinish={handleSubmit}
                    initialValues={{
                        pks_number: props.data.pks_number,
                        description: props.data.description,
                        proposal_id: props.data.proposal_value,
                        upload_file: null,
                        support_document_ids:
                            props.data.beneficiary_document_ids,
                        beneficiary_company_name:
                            props.data.beneficiary_company_name,
                        pks_status: props.data.status,
                    }}
                    layout="vertical"
                >
                    <GhostContainer
                        title={`${
                            isFeedback
                                ? "Revisi Perjanjian Kerjasama (PKS)"
                                : "Edit Perjanjian Kerjasama (PKS)"
                        }`}
                        extra={
                            <Space direction="horizontal">
                                {!isProcessEdit && (
                                    <Button
                                        loading={isLoading}
                                        onClick={handleDraft}
                                        type="dashed"
                                        size="large"
                                    >
                                        Draft
                                    </Button>
                                )}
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
                            <BorderedContainer type="inner" title="Detail PKS">
                                <Row gutter={30}>
                                    <Col span={24} md={{ span: 12 }}>
                                        <Form.Item name="pks_status" hidden>
                                            <Input />
                                        </Form.Item>
                                        <Form.Item
                                            name="pks_number"
                                            label="Nomor"
                                            rules={[yupSync("pks_number")]}
                                        >
                                            <Input placeholder="436/PKS/WR III/UI/2021" />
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
                                                disabled={isProcessEdit}
                                            />
                                        </Form.Item>
                                        <Form.Item label="Penerima Bantuan">
                                            <Input
                                                value={
                                                    props.data
                                                        ?.beneficiary_company_name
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
                                            <Input.TextArea />
                                        </Form.Item>
                                        <Form.Item
                                            name="upload_file"
                                            label={`${
                                                props.data.status ===
                                                PKSStatus.ApprovedPKS
                                                    ? "Final "
                                                    : ""
                                            }Lampiran PKS`}
                                            rules={[yupSync("upload_file")]}
                                        >
                                            <UploadTemplateInput
                                                accept={
                                                    props.data.status ===
                                                    PKSStatus.ApprovedPKS
                                                        ? ".pdf"
                                                        : docFileType
                                                }
                                                module="pks"
                                                prefix={
                                                    props.data.status ===
                                                    PKSStatus.ApprovedPKS
                                                        ? "final"
                                                        : "attachment"
                                                }
                                                error=""
                                                label=""
                                                placeholder="Tambah File"
                                                {...(props.data.status ===
                                                PKSStatus.ApprovedPKS
                                                    ? {
                                                          defaultFileList: [
                                                              {
                                                                  uid: props.data.id.toFixed(),
                                                                  name:
                                                                      props.data
                                                                          .attachment_finals
                                                                          ?.length &&
                                                                      props.data
                                                                          .attachment_finals[
                                                                          props
                                                                              .data
                                                                              .attachment_finals
                                                                              ?.length -
                                                                              1
                                                                      ]
                                                                          ?.upload_file,
                                                                  preview:
                                                                      props.data
                                                                          .attachment_finals
                                                                          ?.length &&
                                                                      props.data
                                                                          .attachment_finals[
                                                                          props
                                                                              .data
                                                                              .attachment_finals
                                                                              ?.length -
                                                                              1
                                                                      ]
                                                                          ?.upload_file_url,
                                                                  url:
                                                                      props.data
                                                                          .attachment_finals
                                                                          ?.length &&
                                                                      props.data
                                                                          .attachment_finals[
                                                                          props
                                                                              .data
                                                                              .attachment_finals
                                                                              ?.length -
                                                                              1
                                                                      ]
                                                                          ?.upload_file_url,
                                                              },
                                                          ],
                                                      }
                                                    : {
                                                          defaultFileList: [
                                                              {
                                                                  uid: props.data.id.toFixed(),
                                                                  name:
                                                                      props.data
                                                                          .attachment_sheets
                                                                          ?.length &&
                                                                      props.data
                                                                          .attachment_sheets[
                                                                          props
                                                                              .data
                                                                              .attachment_sheets
                                                                              ?.length -
                                                                              1
                                                                      ]
                                                                          ?.upload_file,
                                                                  preview:
                                                                      props.data
                                                                          .attachment_sheets
                                                                          ?.length &&
                                                                      props.data
                                                                          .attachment_sheets[
                                                                          props
                                                                              .data
                                                                              .attachment_sheets
                                                                              ?.length -
                                                                              1
                                                                      ]
                                                                          ?.upload_file_url,
                                                                  url:
                                                                      props.data
                                                                          .attachment_sheets
                                                                          ?.length &&
                                                                      props.data
                                                                          .attachment_sheets[
                                                                          props
                                                                              .data
                                                                              .attachment_sheets
                                                                              ?.length -
                                                                              1
                                                                      ]
                                                                          ?.upload_file_url,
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
                                        disabled={
                                            isStrictEdit ||
                                            !props.data?.beneficiary_id
                                        }
                                    >
                                        <Link
                                            href={`${Route.PKS}/beneficiaries/${props.data?.beneficiary_id}/add-document?pks_id=${props.data?.id}`}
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
                                        disabled={isStrictEdit}
                                        className="card-table"
                                        columns={columns}
                                        dataSource={props.list_beneficiary_documents.items.map(
                                            (doc) => ({
                                                key: doc.beneficiary_documents_id,
                                                name: doc.support_documents_name,
                                                attachment:
                                                    doc.attachment.upload_file,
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

export default EditPKS;
