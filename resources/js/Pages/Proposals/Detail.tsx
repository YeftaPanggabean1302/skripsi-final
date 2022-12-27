import {
    EProposalPhaseType,
    EProposalStatus,
    EProposalType,
    TDataProposalDetail,
} from "@/Modules/Proposals/Entity/Proposal";
import React from "react";
import { Inertia } from "@inertiajs/inertia";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    Button,
    Card,
    Checkbox,
    Col,
    Modal,
    Row,
    Space,
    Tag,
    Typography,
    Collapse,
} from "antd";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { toCapitalCase } from "@/Utils/string";
import { TDataUser } from "@/Modules/User";
import { checkPermission, toCurrency } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import LogReminderList from "@/Components/List/LogReminder";
import LogCollapse from "@/Components/Collapse/LogCollapse";
import DownloadIcon from "@/Components/Icon/DownloadIcon";

type TPropsProposalDetail = {
    data: TDataProposalDetail;
    user: {
        info: TDataUser;
    };
};

const DetailPage = (props: TPropsProposalDetail) => {
    const { data } = props;
    const { permissions } = props.user.info.role;

    const checkActionLabel = () => {
        let authorized = undefined;
        if (data.phase === EProposalPhaseType.FSA) {
            if (getStatus(data) === EProposalStatus.Process)
                authorized =
                    checkPermission(permissions, Permission.prosesFsa) &&
                    "Proses";

            if (getStatus(data) === EProposalStatus.Draft)
                authorized =
                    checkPermission(permissions, Permission.editFsa) && "Edit";

            if (getStatus(data) === EProposalStatus.Feedback)
                authorized =
                    checkPermission(permissions, Permission.editFsa) &&
                    "Revisi";

            if (getStatus(data) === EProposalStatus.Approval)
                authorized =
                    checkPermission(permissions, Permission.keputusanFsa) &&
                    "Persetujuan";

            if (getStatus(data) === EProposalStatus.UploadFinal)
                authorized =
                    checkPermission(permissions, Permission.uploadFsaFinal) &&
                    "Upload Final";

            if (!authorized && data.status_fsa)
                authorized =
                    checkPermission(permissions, Permission.detailFsa) &&
                    "Detail";
        }

        if (data.phase === EProposalPhaseType.SURVEY) {
            if (getStatus(data) === EProposalStatus.Process)
                authorized =
                    checkPermission(
                        permissions,
                        Permission.prosesSurveyLapangan,
                    ) && "Proses";

            if (getStatus(data) === EProposalStatus.Draft)
                authorized =
                    checkPermission(
                        permissions,
                        Permission.editSurveyLapangan,
                    ) && "Edit";

            if (getStatus(data) === EProposalStatus.Feedback)
                authorized =
                    checkPermission(
                        permissions,
                        Permission.editSurveyLapangan,
                    ) && "Revisi";

            if (getStatus(data) === EProposalStatus.Approval)
                authorized =
                    checkPermission(
                        permissions,
                        Permission.keputusanSurveyLapangan,
                    ) && "Persetujuan";

            if (getStatus(data) === EProposalStatus.UploadFinal)
                authorized =
                    checkPermission(
                        permissions,
                        Permission.uploadSurveyLapanganFinal,
                    ) && "Upload Final";

            if (!authorized && data.status_survey)
                authorized =
                    checkPermission(
                        permissions,
                        Permission.detailSurveyLapangan,
                    ) && "Detail";
        }

        if (data.phase === EProposalPhaseType.ASSESSMENT) {
            if (getStatus(data) === EProposalStatus.Process)
                authorized =
                    checkPermission(permissions, Permission.prosesAssessment) &&
                    "Proses";

            if (getStatus(data) === EProposalStatus.Draft)
                authorized =
                    checkPermission(permissions, Permission.editAssessment) &&
                    "Edit";

            if (getStatus(data) === EProposalStatus.Feedback)
                authorized =
                    checkPermission(permissions, Permission.editAssessment) &&
                    "Revisi";

            if (getStatus(data) === EProposalStatus.Approval)
                authorized =
                    checkPermission(
                        permissions,
                        Permission.keputusanAssessment,
                    ) && "Persetujuan";

            if (getStatus(data) === EProposalStatus.UploadFinal)
                authorized =
                    checkPermission(
                        permissions,
                        Permission.uploadAssessmentFinal,
                    ) && "Upload Final";

            if (!authorized && data.status_assessment)
                authorized =
                    checkPermission(permissions, Permission.detailAssessment) &&
                    "Detail";
        }

        return authorized;
    };

    const handleButtonEdit = () => {
        return Inertia.replace(`${Route.UpdateProposal}/${data.id}`);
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
                Inertia.delete(`${EndpointRoute.DeleteProposal}/${data.id}`);
            },
        });
    };

    const handleToggleSurvey = () => {
        Modal.confirm({
            title: `Anda yakin akan ${
                data.need_a_survey ? "mematikan" : "mengaktifkan "
            } survey?`,
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.post(`${EndpointRoute.UpdateToggleSurvey}/${data.id}`);
            },
        });
    };

    const getStatus = (record: TDataProposalDetail): EProposalStatus => {
        let status = undefined;
        if (record.phase === EProposalPhaseType.FSA) status = record.status_fsa;
        if (record.phase === EProposalPhaseType.SURVEY)
            status = record.status_survey;
        if (record.phase === EProposalPhaseType.ASSESSMENT)
            status = record.status_assessment;
        if (record.phase === EProposalPhaseType.DONE)
            status = EProposalStatus.Done;
        if (status === null && !record.is_draft) status = "Proses";
        if (status === null && record.is_draft) status = "Draft";
        return status;
    };

    const getPhase = (record: TDataProposalDetail) => {
        const phase =
            record.phase === EProposalPhaseType.FSA
                ? record.phase
                : toCapitalCase(record.phase);

        if (record.phase === EProposalPhaseType.DONE) return "";
        return !record.is_draft ? phase : "";
    };

    const currentActionLabel = checkActionLabel();

    return (
        <>
            <Main title="Detail Proposal">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        { label: "Detail Proposal", href: null },
                    ]}
                >
                    <Container>
                        <Row gutter={[16, 24]}>
                            <Col span={24}>
                                <Row justify="space-between" align="middle">
                                    <Col>
                                        <Space>
                                            <Space size={0}>
                                                <Typography.Text type="secondary">
                                                    Status Proposal :
                                                </Typography.Text>
                                                <Tag
                                                    color={
                                                        statusProposalColors[
                                                            getStatus(data)
                                                        ]
                                                    }
                                                    style={{
                                                        marginLeft: "0.75rem",
                                                    }}
                                                >
                                                    {getStatus(data)}{" "}
                                                    {getPhase(data)}
                                                </Tag>
                                            </Space>
                                            <Space>
                                                {data.url_file_fsa
                                                    ?.upload_file_url &&
                                                    checkPermission(
                                                        permissions,
                                                        Permission.downloadFsaFinal,
                                                    ) && (
                                                        <Button
                                                            type="ghost"
                                                            icon={
                                                                <DownloadIcon
                                                                    style={{
                                                                        verticalAlign:
                                                                            "text-bottom",
                                                                        marginRight:
                                                                            "4px",
                                                                    }}
                                                                />
                                                            }
                                                            href={
                                                                data
                                                                    .url_file_fsa
                                                                    ?.upload_file_url
                                                            }
                                                            target="_blank"
                                                        >
                                                            Final FSA
                                                        </Button>
                                                    )}
                                                {data.url_file_survey
                                                    ?.upload_file_url &&
                                                    checkPermission(
                                                        permissions,
                                                        Permission.downloadSurveyFinal,
                                                    ) && (
                                                        <Button
                                                            type="ghost"
                                                            icon={
                                                                <DownloadIcon
                                                                    style={{
                                                                        verticalAlign:
                                                                            "text-bottom",
                                                                        marginRight:
                                                                            "4px",
                                                                    }}
                                                                />
                                                            }
                                                            href={
                                                                data
                                                                    .url_file_survey
                                                                    ?.upload_file_url
                                                            }
                                                            target="_blank"
                                                        >
                                                            Final Survey
                                                        </Button>
                                                    )}
                                                {data.url_file_assessment
                                                    ?.upload_file_url &&
                                                    checkPermission(
                                                        permissions,
                                                        Permission.downloadAssessmentFinal,
                                                    ) && (
                                                        <Button
                                                            type="ghost"
                                                            icon={
                                                                <DownloadIcon
                                                                    style={{
                                                                        verticalAlign:
                                                                            "text-bottom",
                                                                        marginRight:
                                                                            "4px",
                                                                    }}
                                                                />
                                                            }
                                                            href={
                                                                data
                                                                    .url_file_assessment
                                                                    ?.upload_file_url
                                                            }
                                                            target="_blank"
                                                        >
                                                            Final Assessment
                                                        </Button>
                                                    )}
                                            </Space>
                                        </Space>
                                    </Col>
                                    <Col
                                        style={{
                                            textAlign: "end",
                                            display: "block",
                                        }}
                                    >
                                        <Space direction="vertical">
                                            <Space>
                                                {!data.is_draft &&
                                                    data.phase !==
                                                        EProposalPhaseType.DONE && (
                                                        <>
                                                            {data.type ===
                                                                EProposalType.TJSL &&
                                                                currentActionLabel && (
                                                                    <Button
                                                                        type="primary"
                                                                        onClick={() =>
                                                                            Inertia.replace(
                                                                                data.url_type_tjsl,
                                                                            )
                                                                        }
                                                                    >
                                                                        {
                                                                            currentActionLabel
                                                                        }{" "}
                                                                        {getPhase(
                                                                            data,
                                                                        )}
                                                                    </Button>
                                                                )}

                                                            {data.type ===
                                                                EProposalType.SMI_SHARE &&
                                                                currentActionLabel && (
                                                                    <Button
                                                                        type="primary"
                                                                        onClick={() =>
                                                                            Inertia.replace(
                                                                                data.url_type_smi_share,
                                                                            )
                                                                        }
                                                                    >
                                                                        {
                                                                            currentActionLabel
                                                                        }{" "}
                                                                        {getPhase(
                                                                            data,
                                                                        )}
                                                                    </Button>
                                                                )}
                                                        </>
                                                    )}
                                                {data.is_draft &&
                                                    checkPermission(
                                                        permissions,
                                                        Permission.editProposal,
                                                    ) && (
                                                        <Button
                                                            onClick={
                                                                handleButtonEdit
                                                            }
                                                        >
                                                            Edit
                                                        </Button>
                                                    )}
                                                {data.is_draft &&
                                                    checkPermission(
                                                        permissions,
                                                        Permission.hapusProposal,
                                                    ) && (
                                                        <Button
                                                            type="primary"
                                                            danger
                                                            onClick={
                                                                handleDelete
                                                            }
                                                        >
                                                            Hapus
                                                        </Button>
                                                    )}
                                            </Space>
                                        </Space>
                                    </Col>
                                </Row>
                                <Card
                                    style={{
                                        border: "1px solid #dadada",
                                        marginTop: "2rem",
                                    }}
                                >
                                    <Row gutter={[24, 0]}>
                                        <Col span={24} lg={12}>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Nomor Proposal
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.proposal_number}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Tanggal
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.created_at}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Sektor
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.sector_name}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Nama Pengusul
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.stakeholder_proposer
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Stakeholder
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.stakeholder_institution
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Judul Proposal
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.title}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Tipe Proposal
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.type}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Rincian Kegiatan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.description}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col span={24} lg={12}>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Penerima Bantuan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.beneficiary_company_name
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Jumlah Penerima
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {
                                                            data.number_of_beneficiary
                                                        }
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Wilayah
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data.location_province}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Anggaran Usulan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {toCurrency(
                                                            data.proposed_budget,
                                                        )}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        Anggaran Disetujui
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {toCurrency(
                                                            data.approved_budget,
                                                        )}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
                                            >
                                                <Col span={9}>
                                                    <Typography.Text type="secondary">
                                                        PIC Staff TJLS
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15}>
                                                    <Typography.Text>
                                                        {data?.created_by_name}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>

                                            {data.status_assessment ===
                                                EProposalStatus.Feedback && (
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Keterangan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {
                                                                data.assessment_feedback
                                                            }
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                            )}
                                            {data.type ===
                                                EProposalType.TJSL && (
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Survey Lapangan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Checkbox
                                                            checked={
                                                                data.need_a_survey
                                                            }
                                                            onChange={
                                                                handleToggleSurvey
                                                            }
                                                            disabled={
                                                                !(
                                                                    data.phase ===
                                                                        EProposalPhaseType.FSA &&
                                                                    getStatus(
                                                                        data,
                                                                    ) ===
                                                                        EProposalStatus.Process
                                                                ) &&
                                                                !data.is_draft
                                                            }
                                                        >
                                                            Survey
                                                        </Checkbox>
                                                    </Col>
                                                </Row>
                                            )}
                                            {data.is_rejected && (
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Kesimpulan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            Proposal tidak
                                                            dilanjutkan
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                            )}
                                        </Col>
                                    </Row>
                                </Card>
                            </Col>
                        </Row>
                    </Container>
                </MainContent>
                <LogSidebar>
                    <LogCollapse>
                        <LogCollapse.Panel
                            header="Workflow / Log Masukan Proposal"
                            key="1"
                        >
                            <LogActivityList
                                logs={data.activities.map((activity) => ({
                                    causer_name: activity.causer_name,
                                    description: activity.description,
                                    created_at: activity.created_at,
                                }))}
                            />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log History File Proposal"
                            key="2"
                        >
                            <LoghistoryFile
                                logs={data.attachments.map((attachment) => ({
                                    causer_name: attachment.causer_name,
                                    attachment: {
                                        upload_file: attachment.upload_file,
                                        upload_file_url:
                                            attachment.upload_file_url,
                                    },
                                    created_at: attachment.created_at,
                                }))}
                            />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log Reminder Proposal"
                            key="3"
                        >
                            <LogReminderList logs={data.reminder_logs} />
                        </LogCollapse.Panel>
                    </LogCollapse>
                </LogSidebar>
            </Main>
        </>
    );
};

export default DetailPage;
