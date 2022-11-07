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
} from "antd";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { LogActivity } from "@/Modules/Common";
import LogActivityList from "@/Components/List/LogActivity";
import { toCapitalCase } from "@/Utils/string";
import { TDataUser } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsProposalDetail = {
    data: TDataProposalDetail;
    logs: LogActivity[];
    user: {
        info: TDataUser;
    };
};

const DetailPage = (props: TPropsProposalDetail) => {
    const { data } = props;
    const idnCurrency = new Intl.NumberFormat("id-ID");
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
                    ) &&
                    Number(data.assessment_phases?.role_id) ===
                        props.user.info.role.id &&
                    "Persetujuan " + props.user.info.role.name;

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

    const getStatus = (record: TDataProposalDetail): EProposalStatus => {
        let status = undefined;
        if (record.phase === EProposalPhaseType.FSA) status = record.status_fsa;
        if (record.phase === EProposalPhaseType.SURVEY)
            status = record.status_survey;
        if (record.phase === EProposalPhaseType.ASSESSMENT)
            status = record.status_assessment;
        if (status === null && !record.is_draft) status = "Proses";
        if (status === null && record.is_draft) status = "Draft";
        return status;
    };

    const getPhase = (record: TDataProposalDetail) => {
        const phase =
            record.phase === EProposalPhaseType.FSA
                ? record.phase
                : toCapitalCase(record.phase);

        return !record.is_draft ? phase : "";
    };

    const currentActionLabel = checkActionLabel();

    return (
        <>
            <Main
                title="Detail Proposal"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    { label: "Detail Proposal", href: null },
                ]}
            >
                <Container
                    style={{
                        minHeight: "100%",
                        display: "flex",
                    }}
                >
                    <Row
                        gutter={[16, 24]}
                        style={{
                            minHeight: "100%",
                            flex: 1,
                        }}
                    >
                        <Col span={18}>
                            <Row>
                                <Col span={12}>
                                    <Typography.Text type="secondary">
                                        Status Proposal :
                                    </Typography.Text>
                                    <Tag
                                        color={
                                            data.is_rejected ? `red` : `blue`
                                        }
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {getStatus(data)} {getPhase(data)}
                                    </Tag>
                                </Col>
                                <Col
                                    span={12}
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
                                                        onClick={handleDelete}
                                                    >
                                                        Hapus
                                                    </Button>
                                                )}
                                        </Space>
                                        <Space>
                                            {data.url_file_fsa
                                                ?.upload_file_url &&
                                                checkPermission(
                                                    permissions,
                                                    Permission.downloadFsaFinal,
                                                ) && (
                                                    <Button
                                                        type="link"
                                                        href={
                                                            data.url_file_fsa
                                                                ?.upload_file_url
                                                        }
                                                        target="_blank"
                                                    >
                                                        Final upload FSA
                                                    </Button>
                                                )}
                                            {data.url_file_survey
                                                ?.upload_file_url &&
                                                checkPermission(
                                                    permissions,
                                                    Permission.downloadSurveyFinal,
                                                ) && (
                                                    <Button
                                                        type="link"
                                                        href={
                                                            data.url_file_survey
                                                                ?.upload_file_url
                                                        }
                                                        target="_blank"
                                                    >
                                                        Final upload Survey
                                                    </Button>
                                                )}
                                            {data.url_file_assessment
                                                ?.upload_file_url &&
                                                checkPermission(
                                                    permissions,
                                                    Permission.downloadAssessmentFinal,
                                                ) && (
                                                    <Button
                                                        type="link"
                                                        href={
                                                            data
                                                                .url_file_assessment
                                                                ?.upload_file_url
                                                        }
                                                        target="_blank"
                                                    >
                                                        Final upload Assessment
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
                                <Row gutter={[24, 24]}>
                                    <Col span={12}>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    No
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
                                                    {data.stakeholder_proposer}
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
                                    <Col span={12}>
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
                                                    {data.number_of_beneficiary}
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
                                                    Rp{" "}
                                                    {idnCurrency.format(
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
                                                    Rp{" "}
                                                    {idnCurrency.format(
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
                                                style={{ marginBottom: "1rem" }}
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
                                        {data.type === EProposalType.TJSL && (
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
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
                                                    >
                                                        Survey
                                                    </Checkbox>
                                                </Col>
                                            </Row>
                                        )}
                                        {data.is_rejected && (
                                            <Row
                                                gutter={[16, 24]}
                                                style={{ marginBottom: "1rem" }}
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
                        <Col span={6}>
                            <Card
                                style={{
                                    border: "1px solid #dadada",
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                                headStyle={{
                                    borderBottom: "1.5px solid #dadada",
                                }}
                                title="Workflow / Riwayat Proposal"
                                bodyStyle={{
                                    flexGrow: 1,
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <SelectInput
                                    placeholder="Filter"
                                    label=""
                                    error=""
                                    labelCol={{ xs: 24 }}
                                    options={dummyFilter}
                                />

                                <LogActivityList logs={props.logs} />
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
