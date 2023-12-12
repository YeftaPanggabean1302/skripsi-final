/* eslint-disable @typescript-eslint/naming-convention */
import PKSCard from "@/Components/Detail/PKS/PKSCard";
import PKSHeader from "@/Components/Detail/PKS/PKSHeader";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { PKSStatus, TDataPKS, TPKSDocument } from "@/Modules/PKS";
import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import { InertiaLink, Link } from "@inertiajs/inertia-react";
import {
    Button,
    Col,
    Divider,
    Modal,
    Row,
    Space,
    Table,
    TableColumnsType,
    Typography,
    notification,
} from "antd";
import React from "react";
import {
    IPaginateResponse,
    IPaginationMeta,
    LogActivity,
    LogReminder,
    TLogAttachment,
} from "@/Modules/Common";
import { TDataUser } from "@/Modules/User";
import MainContent from "@/Components/Container/MainContent";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import LogCollapse from "@/Components/Collapse/LogCollapse";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import { TLegalReviewAttachment } from "@/Modules/LegalReview";
import { Inertia } from "@inertiajs/inertia";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

interface IPaginateFilesResponse {
    meta: IPaginationMeta;
    data: Array<TLegalReviewAttachment>;
}

type TPropsPKS = {
    data: TDataPKS;
    list_beneficiary_documents: IPaginateResponse<TPKSDocument>;
    list_legal_review_additional_files: IPaginateFilesResponse;
    user: {
        info: TDataUser;
    };
    attachmentLogs: TLogAttachment[];
    logs: LogActivity[];
    reminder_logs: LogReminder[];
    download_template_verbal: string;
};

const DetailPage = (props: TPropsPKS): JSX.Element => {
    const {
        data,
        list_beneficiary_documents,
        list_legal_review_additional_files,
    } = props;
    const { permissions } = props.user.info.role;
    const roleId = props.user.info.role.id;
    const roleName = props.user.info.role.name;
    const rolePhaseId = data.phases?.role_id;

    const handlePermissionEditDraft = () => {
        if (
            checkPermission(permissions, Permission.editPks) &&
            data.status === PKSStatus.DraftPKS
        ) {
            return true;
        }
        return false;
    };

    const handlePermissionEditDone = () => {
        if (
            checkPermission(permissions, Permission.editPksSetelahPksSelesai) &&
            data.status === PKSStatus.UploadVerbalSheetPKS
        ) {
            return true;
        }
        return false;
    };

    const beneficiaryColumns: TableColumnsType<TPKSDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "support_documents_name",
                key: "support_documents_name",
                render: (value, record, i) => (
                    <Typography.Text type="secondary" underline key={i}>
                        {record.support_documents_name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record, i) => (
                    <Typography.Link
                        key={i}
                        italic
                        style={{
                            color: "var(--blue-primary-5)",
                        }}
                        target="_blank"
                        {...(record.attachment?.upload_file_url && {
                            href: record.attachment?.upload_file_url,
                        })}
                    >
                        {record.attachment?.upload_file}
                    </Typography.Link>
                ),
            },
            {
                title: "Aksi",
                dataIndex: "",
                key: "x",
                render: (_, record, i) => (
                    <Space key={i} split={<Divider type="vertical" />}>
                        {handlePermissionEditDraft() && (
                            <InertiaLink
                                href={`${Route.PKS}/beneficiaries/${data.beneficiary_id}/edit-document/${record.support_document_id}?pks_id=${data.id}&beneficiary_document_id=${record.beneficiary_documents_id}`}
                            >
                                <Typography.Text
                                    style={{
                                        color: "var(--blue-primary-5)",
                                    }}
                                >
                                    Edit
                                </Typography.Text>
                            </InertiaLink>
                        )}
                        {handlePermissionEditDone() && (
                            <InertiaLink
                                href={`${Route.PKS}/beneficiaries/${data.beneficiary_id}/edit-document/${record.support_document_id}?pks_id=${data.id}&beneficiary_document_id=${record.beneficiary_documents_id}`}
                            >
                                <Typography.Text
                                    style={{
                                        color: "var(--blue-primary-5)",
                                    }}
                                >
                                    Edit
                                </Typography.Text>
                            </InertiaLink>
                        )}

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
                                handleDeleteDocumentInRowTable(e, record)
                            }
                        >
                            <Typography.Text type="danger">
                                Hapus
                            </Typography.Text>
                        </Button>
                    </Space>
                ),
            },
        ],
        [],
    );

    const handleDeleteDocumentInRowTable = (
        e: React.MouseEvent<HTMLElement>,
        record: TPKSDocument,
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

    const legalReviewAttachmentColumns: TableColumnsType<TLegalReviewAttachment> =
        React.useMemo(
            () => [
                {
                    title: "Nama Dokumen",
                    dataIndex: "description",
                    key: "description",
                    render: (value) => (
                        <Typography.Text type="secondary">
                            {value}
                        </Typography.Text>
                    ),
                },
                {
                    title: "Lampiran Dokumen",
                    key: "attachment",
                    render: (value, record, i) => (
                        <Typography.Link
                            key={i}
                            italic
                            style={{
                                color: "var(--blue-primary-5)",
                            }}
                            target="_blank"
                            {...(record.upload_file_url && {
                                href: record.upload_file_url,
                            })}
                        >
                            {record.upload_file}
                        </Typography.Link>
                    ),
                },
            ],
            [],
        );

    return (
        <Main title="Perjanjian Kerja Sama (PKS)">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar Perjanjan Kerja Sama (PKS)",
                        href: Route.PKS,
                    },
                    {
                        label: "Detail PKS",
                        href: `${Route.PKS}/${data?.id}`,
                    },
                ]}
            >
                <Row gutter={[0, 16]}>
                    <Col span={24}>
                        <Space
                            direction="vertical"
                            size="large"
                            style={{ width: "100%" }}
                        >
                            <Space
                                direction="vertical"
                                size={16}
                                style={{ width: "100%" }}
                            >
                                <PKSHeader
                                    pks={data}
                                    permissions={permissions}
                                    roleId={roleId}
                                    rolePhaseId={rolePhaseId}
                                    roleName={roleName}
                                    templateVerbalLink={
                                        props.download_template_verbal
                                    }
                                />

                                <PKSCard pks={data} />
                            </Space>

                            <BorderedContainer
                                type="inner"
                                bodyStyle={{
                                    padding: "0",
                                }}
                                title="Daftar Dokumen Pendukung - Penerima Bantuan"
                                extra={
                                    <Button
                                        type="primary"
                                        disabled={!data.beneficiary_id}
                                    >
                                        <Link
                                            href={`${Route.PKS}/beneficiaries/${data.beneficiary_id}/add-document?pks_id=${data.id}`}
                                        >
                                            <PlusOutlined className="data-table-menu__add-button__icon" />
                                            Tambah Dokumen
                                        </Link>
                                    </Button>
                                }
                            >
                                <Table
                                    className="card-table"
                                    columns={beneficiaryColumns}
                                    dataSource={
                                        list_beneficiary_documents.items
                                    }
                                    rowKey="id"
                                />
                            </BorderedContainer>

                            <BorderedContainer
                                type="inner"
                                bodyStyle={{
                                    padding: "0",
                                }}
                                style={{ display: "none" }}
                                title="Daftar Dokumen Pendukung - Legal Review"
                            >
                                <Table
                                    className="card-table"
                                    columns={legalReviewAttachmentColumns}
                                    dataSource={
                                        list_legal_review_additional_files.data
                                    }
                                    rowKey="id"
                                />
                            </BorderedContainer>
                        </Space>
                    </Col>
                </Row>
            </MainContent>
            <LogSidebar>
                <LogCollapse>
                    <LogCollapse.Panel
                        header="Workflow / Log Masukan PKS"
                        key="1"
                    >
                        <LogActivityList logs={props.logs} />
                    </LogCollapse.Panel>
                    <LogCollapse.Panel header="Log History File PKS" key="2">
                        <LoghistoryFile logs={props.attachmentLogs} />
                    </LogCollapse.Panel>
                    <LogCollapse.Panel header="Log Reminder PKS" key="3">
                        <LogReminderList logs={props.reminder_logs} />
                    </LogCollapse.Panel>
                </LogCollapse>
            </LogSidebar>
        </Main>
    );
};

export default DetailPage;
