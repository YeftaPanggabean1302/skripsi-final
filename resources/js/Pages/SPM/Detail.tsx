import LogCollapse from "@/Components/Collapse/LogCollapse";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    SPMStatus,
    TPropsSPMDetail,
    TSPMProposalBeneficiaryDocument,
} from "@/Modules/SPM";
import { statusSPMColors } from "@/Modules/SPM/Data/Status";
import { checkPermission, toCurrency } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Card,
    Col,
    Modal,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React from "react";

const DetailPage = (props: TPropsSPMDetail) => {
    const { data, user, logs } = props;

    const permissions = props.user.info.role.permissions;

    const columns: TableColumnsType<TSPMProposalBeneficiaryDocument> =
        React.useMemo(
            () => [
                {
                    title: "Nama Dokumen Pendukung",
                    dataIndex: "name",
                    key: "name",
                    render: (value, record) => (
                        <Typography.Text type="secondary" underline>
                            {record.document_name}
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
                                color: "var(--blue-primary-5)",
                            }}
                            target="_blank"
                            href={record.document_attachment?.upload_file_url}
                        >
                            {record.document_attachment?.upload_file}
                        </Typography.Link>
                    ),
                },
            ],
            [],
        );

    const dataSource = props?.data?.listBeneficiaryDocuments;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.SPM}/${data.spm_data?.spm_id}/delete`);
    };

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                onDelete();
            },
        });
    };

    const getCurrentPhasePermission = () => {
        const currentPhaseUserId = props.currentPhase?.data?.user_id;
        if (!currentPhaseUserId) {
            return +props.currentPhase?.data?.role_id === user?.info?.role?.id;
        } else {
            return +props.currentPhase?.data?.user_id === user?.info?.id;
        }
    };

    const currentPhasePermission = getCurrentPhasePermission();

    const isShowDecision =
        checkPermission(permissions, Permission.keputusanSpmpum) &&
        data.status === SPMStatus.Approval &&
        currentPhasePermission;

    const isShowEdit =
        checkPermission(permissions, Permission.editSpmpum) &&
        data.status === SPMStatus.Draft;

    const isShowRevision =
        checkPermission(permissions, Permission.editSpmpum) &&
        data.status === SPMStatus.Feedback;

    const isShowDelete =
        checkPermission(permissions, Permission.hapusSpmpum) &&
        data.status === SPMStatus.Draft;

    const isShowUploadFinal =
        checkPermission(permissions, Permission.uploadSpmpumFinal) &&
        data.status === SPMStatus.UploadFinal;

    return (
        <>
            <Main title="Detail Surat Perintah Membayar">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar SPM", href: Route.SPM },
                        {
                            label: "Detail SPM",
                            href: `${Route.SPM}/${data.spm_data.spm_id}`,
                        },
                    ]}
                >
                    <Row gutter={[16, 24]}>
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
                                    <Row align="middle">
                                        <Col span={12}>
                                            <Typography.Text type="secondary">
                                                Status SPM :
                                            </Typography.Text>
                                            <Tag
                                                color={
                                                    statusSPMColors[data.status]
                                                }
                                                style={{
                                                    marginLeft: "0.75rem",
                                                }}
                                            >
                                                {data.status} SPM
                                            </Tag>
                                        </Col>
                                        <Col
                                            span={12}
                                            style={{ textAlign: "end" }}
                                        >
                                            <Space>
                                                {isShowDecision && (
                                                    <Button
                                                        type="primary"
                                                        onClick={() =>
                                                            Inertia.visit(
                                                                `${Route.DecisionSPM}/${data.spm_data?.spm_id}`,
                                                            )
                                                        }
                                                    >
                                                        Persetujuan SPM
                                                    </Button>
                                                )}

                                                {isShowUploadFinal && (
                                                    <Button
                                                        type="primary"
                                                        onClick={() =>
                                                            Inertia.visit(
                                                                `${Route.SPM}/${data.spm_data?.spm_id}/upload-final`,
                                                            )
                                                        }
                                                    >
                                                        Upload Final SPM
                                                    </Button>
                                                )}

                                                {isShowRevision && (
                                                    <Button
                                                        type="ghost"
                                                        onClick={() =>
                                                            Inertia.visit(
                                                                `${Route.RevisionSPM}/${data.spm_data?.spm_id}`,
                                                            )
                                                        }
                                                    >
                                                        Revisi
                                                    </Button>
                                                )}

                                                {isShowEdit && (
                                                    <Button
                                                        type="ghost"
                                                        onClick={() =>
                                                            Inertia.visit(
                                                                `${Route.UpdateSPM}/${data.spm_data?.spm_id}`,
                                                            )
                                                        }
                                                    >
                                                        Edit
                                                    </Button>
                                                )}

                                                {isShowDelete && (
                                                    <Button
                                                        danger
                                                        onClick={handleDelete}
                                                        type="primary"
                                                    >
                                                        Hapus
                                                    </Button>
                                                )}
                                            </Space>
                                        </Col>
                                    </Row>

                                    <BorderedContainer
                                        type="inner"
                                        title="Detail Surat Perintah Membayar"
                                    >
                                        <Row gutter={[24, 24]}>
                                            <Col span={24}>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Nomor SPM
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {data?.spm_data
                                                                ?.spm_number ||
                                                                "-"}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Nomor / Judul
                                                            Proposal
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {data?.proposal_name ||
                                                                "-"}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Penerima Bantuan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {data?.spm_data
                                                                ?.beneficiary_name ||
                                                                "-"}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Assessment
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Link
                                                            style={{
                                                                color: "var(--blue-primary-5)",
                                                            }}
                                                            italic
                                                            target="_blank"
                                                            href={
                                                                data
                                                                    ?.assessment_attachment
                                                                    ?.upload_file_url
                                                            }
                                                        >
                                                            {data
                                                                ?.assessment_attachment
                                                                ?.upload_file ||
                                                                "-"}
                                                        </Typography.Link>
                                                    </Col>
                                                </Row>

                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Memo Penyaluran
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Link
                                                            style={{
                                                                color: "var(--blue-primary-5)",
                                                            }}
                                                            italic
                                                            target="_blank"
                                                            href={
                                                                data
                                                                    ?.distribution_memo_attachment
                                                                    ?.upload_file_url
                                                            }
                                                        >
                                                            {data
                                                                ?.distribution_memo_attachment
                                                                ?.upload_file ||
                                                                "-"}
                                                        </Typography.Link>
                                                    </Col>
                                                </Row>

                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            PKS
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Link
                                                            style={{
                                                                color: "var(--blue-primary-5)",
                                                            }}
                                                            italic
                                                            target="_blank"
                                                            href={
                                                                data
                                                                    ?.pks_attachment
                                                                    ?.upload_file_url
                                                            }
                                                        >
                                                            {data
                                                                ?.pks_attachment
                                                                ?.upload_file ||
                                                                "-"}
                                                        </Typography.Link>
                                                    </Col>
                                                </Row>

                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            FPKK
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Link
                                                            style={{
                                                                color: "var(--blue-primary-5)",
                                                            }}
                                                            italic
                                                            target="_blank"
                                                            href={
                                                                data
                                                                    ?.fpkk_attachment
                                                                    ?.upload_file_url
                                                            }
                                                        >
                                                            {data
                                                                ?.fpkk_attachment
                                                                ?.upload_file ||
                                                                "-"}
                                                        </Typography.Link>
                                                    </Col>
                                                </Row>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            BAST
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Link
                                                            style={{
                                                                color: "var(--blue-primary-5)",
                                                            }}
                                                            italic
                                                            target="_blank"
                                                            href={
                                                                data
                                                                    ?.bast_attachment
                                                                    ?.upload_file_url
                                                            }
                                                        >
                                                            {data
                                                                ?.bast_attachment
                                                                ?.upload_file ||
                                                                "-"}
                                                        </Typography.Link>
                                                    </Col>
                                                </Row>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Jumlah Bantuan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {toCurrency(
                                                                data.payment_amount,
                                                            )}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Metode Pembayaran
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {
                                                                data?.spm_data
                                                                    ?.payment_type
                                                            }{" "}
                                                            -{" "}
                                                            {
                                                                data?.spm_data
                                                                    ?.beneficiary_name
                                                            }{" "}
                                                            {
                                                                data
                                                                    ?.beneficiary
                                                                    ?.bank_name
                                                            }{" "}
                                                            {
                                                                data
                                                                    ?.beneficiary
                                                                    ?.bank_branch_office
                                                            }{" "}
                                                            NoRek:{" "}
                                                            {
                                                                data
                                                                    ?.beneficiary
                                                                    ?.bank_account_number
                                                            }
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>

                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Lampiran SPM
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Link
                                                            style={{
                                                                color: "var(--blue-primary-5)",
                                                            }}
                                                            italic
                                                            target="_blank"
                                                            href={
                                                                data
                                                                    ?.spm_attachment
                                                                    ?.upload_file_url
                                                            }
                                                        >
                                                            {data
                                                                ?.spm_attachment
                                                                ?.upload_file ||
                                                                "-"}
                                                        </Typography.Link>
                                                    </Col>
                                                </Row>

                                                {data?.status ===
                                                    SPMStatus.Feedback && (
                                                    <Row
                                                        gutter={[16, 24]}
                                                        style={{
                                                            marginBottom:
                                                                "1rem",
                                                        }}
                                                    >
                                                        <Col span={9}>
                                                            <Typography.Text type="secondary">
                                                                Masukan
                                                            </Typography.Text>
                                                        </Col>
                                                        <Col span={15}>
                                                            <Typography.Text>
                                                                {
                                                                    data?.feedback_note
                                                                }
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>
                                                )}
                                            </Col>
                                        </Row>
                                    </BorderedContainer>
                                </Space>

                                <BorderedContainer
                                    type="inner"
                                    bodyStyle={{
                                        padding: "0",
                                    }}
                                    title="Daftar Dokumen Pendukung"
                                >
                                    <Table
                                        className="card-table"
                                        columns={columns}
                                        dataSource={dataSource}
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
                            header="Workflow/Log Masukan SPM"
                            key="1"
                        >
                            <LogActivityList logs={logs} />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log History File SPM"
                            key="2"
                        >
                            <LoghistoryFile logs={props.attachmentLogs} />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel header="Log Reminder SPM" key="3">
                            <LogReminderList logs={props.reminder_logs} />
                        </LogCollapse.Panel>
                    </LogCollapse>
                </LogSidebar>
            </Main>
        </>
    );
};

export default DetailPage;
