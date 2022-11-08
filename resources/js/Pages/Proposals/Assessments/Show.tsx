import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    Button,
    Card,
    Col,
    DatePicker,
    Form,
    Row,
    Space,
    Tag,
    Typography,
} from "antd";
import Title from "antd/lib/typography/Title";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import moment from "moment";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { docFileType, pdfFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import {
    TFormApprovalAssessment,
    TDataAssessmentDetail,
} from "@/Modules/Proposals/Entity/Assessment";
import {
    EProposalStatus,
    TDataProposalDetail,
    TUploadFinalFSA,
} from "@/Modules/Proposals";
import { EApprovalState } from "@/Modules/Approvals";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import { Link } from "@inertiajs/inertia-react";
import { toCapitalCase } from "@/Utils/string";
import { TDataUser } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import FileInfo from "@/Components/Text/FileInfo";

const schema: yup.SchemaOf<TFormApprovalAssessment> = yup.object().shape({
    approve: yup.string().required("Field Keputusan wajib diisi"),
    notes: yup.string().when("approve", {
        is: EApprovalState.Feedback,
        then: yup.string().required("Field catatan wajib diisi"),
    }),
    upload_file: yup.string().when("approve", {
        is: EApprovalState.Rejected,
        then: yup.string().required("Field upload file wajib diisi"),
    }),
});

const schemaUploadFinal: yup.SchemaOf<TUploadFinalFSA> = yup.object().shape({
    upload_file: yup.string(),
});

type TPropsAssessment = {
    download_template_assessment: string;
    proposal: TDataProposalDetail;
    assessment: TDataAssessmentDetail;
    approval_state_options: SelectOption[];
    user: {
        info: TDataUser;
    };
};

const ProcessAssessmentDetail = (props: TPropsAssessment) => {
    const { proposal, assessment, approval_state_options } = props;
    const { permissions } = props.user.info.role;
    const dateFormatList = ["DD/MM/YYYY", "DD/MM/YY"];
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isRejected, setIsRejected] = React.useState(false);
    const [isFeedback, setIsFeedback] = React.useState(false);

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
    } = useForm<TFormApprovalAssessment>({
        mode: "onChange",
        resolver:
            !proposal.is_rejected &&
            assessment.status === EProposalStatus.UploadFinal
                ? yupResolver(schemaUploadFinal)
                : yupResolver(schema),
        defaultValues: {},
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.ApprovalAssessmentProposal}/${assessment.id}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    const onSubmitFinalUpload = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.FinalUploadAssessmentProposal}/${assessment.id}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(`${Route.Proposals}/${proposal.id}`);
    };

    const handleOnChangeApprove = (value: string) => {
        if (value === EApprovalState.Rejected) {
            setIsRejected(true);
            setIsFeedback(false);
        } else if (value === EApprovalState.Feedback) {
            setIsRejected(false);
            setIsFeedback(true);
        } else {
            setIsRejected(false);
            setIsFeedback(false);
        }
    };

    return (
        <>
            <Main
                title="Detail Assessment"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    {
                        label: "Detail Proposal",
                        href: `${Route.Proposals}/${proposal.id}`,
                    },
                    { label: "Detail Assessment", href: null },
                ]}
            >
                <Card
                    style={{
                        borderRadius: "5px",
                        border: " 1px solid #DADADA",
                        width: "100%",
                        marginTop: "1.5rem",
                    }}
                    bodyStyle={{
                        padding: "0",
                        background: "#FBFBFB",
                    }}
                    headStyle={{
                        borderBottom: "1.5px solid #dadada",
                    }}
                    actions={[
                        <Row justify="end" style={{ padding: "0.5rem 1.5rem" }}>
                            <Space>
                                <Button type="ghost" onClick={handleCancel}>
                                    Kembali
                                </Button>
                                {assessment.status === EProposalStatus.Draft &&
                                    checkPermission(
                                        permissions,
                                        Permission.editAssessment,
                                    ) && (
                                        <Link
                                            href={`${Route.Proposals}/${proposal.id}${Route.UpdateAssessmentProposal}/${assessment.id}`}
                                        >
                                            <Button
                                                type="primary"
                                                htmlType="button"
                                            >
                                                Edit
                                            </Button>
                                        </Link>
                                    )}
                                {assessment.status ===
                                    EProposalStatus.Feedback &&
                                    checkPermission(
                                        permissions,
                                        Permission.editAssessment,
                                    ) && (
                                        <Link
                                            href={`${Route.Proposals}/${proposal.id}${Route.FeedbackAssessmentProposal}/${assessment.id}`}
                                        >
                                            <Button
                                                type="primary"
                                                htmlType="button"
                                            >
                                                Revisi
                                            </Button>
                                        </Link>
                                    )}
                                {assessment.status ===
                                    EProposalStatus.Approval &&
                                    checkPermission(
                                        permissions,
                                        Permission.keputusanAssessment,
                                    ) &&
                                    Number(assessment.phases?.role_id) ===
                                        props.user.info.role.id && (
                                        <Button
                                            type="primary"
                                            htmlType="button"
                                            disabled={!isValid}
                                            loading={isLoading}
                                            onClick={onSubmit}
                                        >
                                            Kirim
                                        </Button>
                                    )}
                                {!proposal.is_rejected &&
                                    assessment.status ===
                                        EProposalStatus.UploadFinal &&
                                    checkPermission(
                                        permissions,
                                        Permission.uploadAssessmentFinal,
                                    ) && (
                                        <Button
                                            type="primary"
                                            htmlType="button"
                                            disabled={!isValid}
                                            loading={isLoading}
                                            onClick={onSubmitFinalUpload}
                                        >
                                            Kirim
                                        </Button>
                                    )}
                            </Space>
                        </Row>,
                    ]}
                >
                    <Row style={{ minHeight: "38rem" }}>
                        <Col span={24} style={{ padding: "2rem" }}>
                            <Row>
                                <Col flex="auto">
                                    <Title level={4}>
                                        {proposal.beneficiary_company_name}
                                    </Title>
                                </Col>
                                <Col
                                    flex="220px"
                                    style={{ textAlignLast: "justify" }}
                                >
                                    <Typography.Text type="secondary">
                                        Status :
                                    </Typography.Text>

                                    <Tag
                                        color={`purple`}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {proposal.is_rejected
                                            ? EApprovalState.Rejected
                                            : `${
                                                  proposal.status_assessment ||
                                                  "Proses"
                                              } ${toCapitalCase(
                                                  proposal.phase,
                                              )}`}
                                    </Tag>
                                </Col>
                            </Row>
                            <Row style={{ marginTop: "0.875rem" }}>
                                <Col flex="110px">
                                    <Typography.Text type="secondary">
                                        Sektor
                                    </Typography.Text>
                                </Col>
                                <Col flex="auto">
                                    <Typography.Text>
                                        {proposal.sector_name}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row style={{ marginTop: "0.5rem" }}>
                                <Col flex="110px">
                                    <Typography.Text type="secondary">
                                        Judul Proposal
                                    </Typography.Text>
                                </Col>
                                <Col flex="auto">
                                    <Typography.Text>
                                        {proposal.title}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row style={{ marginTop: "0.5rem" }}>
                                <Col flex="110px">
                                    <Typography.Text type="secondary">
                                        Alamat
                                    </Typography.Text>
                                </Col>
                                <Col flex="auto">
                                    <Typography.Text>
                                        {proposal.beneficiary_address}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row style={{ marginTop: "0.5rem" }}>
                                <Col flex="110px">
                                    <Typography.Text type="secondary">
                                        Anggaran Usulan
                                    </Typography.Text>
                                </Col>
                                <Col flex="auto">
                                    <Typography.Text>
                                        Rp{" "}
                                        {String(
                                            proposal.proposed_budget,
                                        ).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row style={{ marginTop: "0.5rem" }}>
                                <Col flex="110px">
                                    <Typography.Text type="secondary">
                                        Anggaran Disetujui
                                    </Typography.Text>
                                </Col>
                                <Col flex="auto">
                                    <Typography.Text>
                                        Rp{" "}
                                        {String(
                                            proposal.approved_budget,
                                        ).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                                    </Typography.Text>
                                </Col>
                            </Row>

                            <Form
                                form={form}
                                labelCol={{ span: 3 }}
                                labelAlign="left"
                                colon={false}
                                style={{ width: "100%" }}
                                onFinish={onSubmit}
                                layout="vertical"
                            >
                                <Row style={{ marginTop: "1.5rem" }}>
                                    <Col span={16}>
                                        <Title level={5}>Penyerahan</Title>
                                    </Col>
                                </Row>
                                <Row
                                    style={{ marginTop: "0.5rem" }}
                                    gutter={24}
                                >
                                    <Col span={12}>
                                        <Typography.Text
                                            type="secondary"
                                            style={{
                                                fontSize: "12px",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            Tipe Penyerahan
                                        </Typography.Text>
                                        <div>
                                            {assessment.handover_type ===
                                            "Lumpsum"
                                                ? "Pembayaran Penuh"
                                                : assessment.handover_type}
                                        </div>
                                    </Col>
                                    {/* <Col span={12}>
                                        <Typography.Text
                                            type="secondary"
                                            style={{
                                                fontSize: "12px",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            Metode Serah Terima
                                        </Typography.Text>
                                        <div>{assessment.handover_method}</div>
                                    </Col> */}
                                </Row>
                                {assessment.stage_percentage && (
                                    <Row style={{ marginTop: "1.5rem" }}>
                                        <Col span={24}>
                                            <Typography.Text
                                                type="secondary"
                                                style={{
                                                    fontSize: "12px",
                                                    marginBottom: "0.5rem",
                                                }}
                                            >
                                                Prosentase Tahapan
                                            </Typography.Text>
                                            {assessment.stage_percentage
                                                .split(",")
                                                .map((procentase, index) => (
                                                    <div key={index}>
                                                        <span
                                                            style={{
                                                                width: "25px",
                                                                display:
                                                                    "inline-block",
                                                            }}
                                                        >
                                                            {procentase}
                                                        </span>
                                                        %
                                                    </div>
                                                ))}
                                        </Col>
                                    </Row>
                                )}

                                {/* Input Approval */}
                                {!proposal.is_rejected &&
                                    assessment.status ===
                                        EProposalStatus.Approval &&
                                    checkPermission(
                                        permissions,
                                        Permission.keputusanAssessment,
                                    ) &&
                                    Number(assessment.phases?.role_id) ===
                                        props.user.info.role.id && (
                                        <Row
                                            style={{
                                                marginTop: "1.5rem",
                                                backgroundColor: "#F5F6FF",
                                                padding: "1.5rem 1.5rem 0",
                                            }}
                                        >
                                            <Col
                                                span={24}
                                                style={{
                                                    display: "inline-flex",
                                                }}
                                            >
                                                <Col
                                                    span={12}
                                                    style={{
                                                        marginRight: "12px",
                                                    }}
                                                >
                                                    <Typography.Text
                                                        style={{
                                                            marginBottom: "5px",
                                                        }}
                                                    >
                                                        Kesimpulan Assessment
                                                    </Typography.Text>
                                                    <ControlledSelectInput
                                                        name="approve"
                                                        label=""
                                                        control={control}
                                                        placeholder="Pilih Keputusan Assessment"
                                                        options={
                                                            approval_state_options
                                                        }
                                                        disabled={isLoading}
                                                        defaultActiveFirstOption={
                                                            false
                                                        }
                                                        onSelect={(e) =>
                                                            handleOnChangeApprove(
                                                                e,
                                                            )
                                                        }
                                                    />
                                                </Col>

                                                <Col span={12}>
                                                    {isRejected && (
                                                        <>
                                                            <Typography.Text
                                                                style={{
                                                                    marginBottom:
                                                                        "5px",
                                                                }}
                                                            >
                                                                Tambah File
                                                                Penolakan
                                                            </Typography.Text>
                                                            <ControlledFileInput
                                                                accept={
                                                                    pdfFileType
                                                                }
                                                                placeholder="Upload"
                                                                label=""
                                                                control={
                                                                    control
                                                                }
                                                                name="upload_file"
                                                                module="assessments"
                                                            />
                                                        </>
                                                    )}

                                                    {isFeedback && (
                                                        <>
                                                            <Typography.Text
                                                                style={{
                                                                    marginBottom:
                                                                        "5px",
                                                                }}
                                                            >
                                                                Catatan
                                                            </Typography.Text>
                                                            <ControlledTextAreaInput
                                                                control={
                                                                    control
                                                                }
                                                                name="notes"
                                                                label=""
                                                                placeholder="Catatan"
                                                            />
                                                        </>
                                                    )}
                                                </Col>
                                            </Col>
                                        </Row>
                                    )}

                                {proposal.is_rejected && (
                                    <Row
                                        style={{
                                            marginTop: "1.5rem",
                                            backgroundColor: "#FEF1F1",
                                            padding: "1.5rem 1.5rem",
                                        }}
                                    >
                                        <Col
                                            span={24}
                                            style={{
                                                display: "inline-flex",
                                            }}
                                        >
                                            <Space size="large">
                                                <Typography.Text>
                                                    Kesimpulan :
                                                </Typography.Text>
                                                <Typography.Text
                                                    style={{
                                                        color: "#BD5B52",
                                                    }}
                                                >
                                                    Assessment Tidak Dilanjutkan
                                                </Typography.Text>
                                                <a
                                                    href={
                                                        assessment.approvals[0]
                                                            ?.attachment
                                                            ?.upload_file_url
                                                    }
                                                    target="_blank"
                                                >
                                                    <Typography.Text
                                                        style={{
                                                            color: "#1890FF",
                                                        }}
                                                    >
                                                        Download Surat Penolakan
                                                    </Typography.Text>
                                                </a>
                                            </Space>
                                        </Col>
                                    </Row>
                                )}

                                {!proposal.is_rejected &&
                                    assessment.status ===
                                        EProposalStatus.UploadFinal &&
                                    checkPermission(
                                        permissions,
                                        Permission.uploadAssessmentFinal,
                                    ) && (
                                        <Row
                                            style={{
                                                marginTop: "1.5rem",
                                                backgroundColor: "#E4F8DD",
                                                padding: "1.5rem 1.5rem 0",
                                            }}
                                        >
                                            <Col
                                                span={24}
                                                style={{
                                                    display: "inline-flex",
                                                }}
                                            >
                                                <Col
                                                    span={12}
                                                    style={{
                                                        marginRight: "12px",
                                                    }}
                                                >
                                                    <Typography.Text
                                                        style={{
                                                            marginBottom: "5px",
                                                        }}
                                                    >
                                                        Assessment Final Upload
                                                    </Typography.Text>
                                                    <ControlledFileInput
                                                        accept={pdfFileType}
                                                        placeholder="Final Upload"
                                                        label=""
                                                        control={control}
                                                        name="upload_file"
                                                        labelCol={{ xs: 24 }}
                                                        module="fsas"
                                                    />
                                                </Col>
                                            </Col>
                                        </Row>
                                    )}

                                {assessment.status ===
                                    EProposalStatus.Approval && (
                                    <Row style={{ marginTop: "3rem" }}>
                                        <Col span={24}>
                                            <FileInfo
                                                label="Link File Assessment"
                                                title={
                                                    assessment.attachments[0]
                                                        .upload_file
                                                }
                                                link={
                                                    assessment.attachments[0]
                                                        .upload_file_url
                                                }
                                            />
                                        </Col>
                                    </Row>
                                )}

                                {assessment.status ===
                                    EProposalStatus.Rejected && (
                                    <div style={{ marginTop: "3rem" }}>
                                        <FileInfo
                                            title={
                                                assessment.approvals[0]
                                                    .attachment.upload_file
                                            }
                                        />
                                    </div>
                                )}
                            </Form>

                            {assessment.status === EProposalStatus?.Feedback &&
                                checkPermission(
                                    permissions,
                                    Permission.editAssessment,
                                ) && (
                                    <>
                                        <Row style={{ marginTop: "1.5rem" }}>
                                            <Col span={24}>
                                                <Title level={5}>
                                                    Feedback
                                                </Title>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col span={24}>
                                                {
                                                    assessment.approvals[
                                                        assessment.approvals
                                                            .length - 1
                                                    ].notes
                                                }
                                            </Col>
                                        </Row>
                                    </>
                                )}
                        </Col>
                        {/* TODO: potentially removed */}
                        {/* <Col
                            span={8}
                            style={{
                                borderLeft: "1px solid #dadada",
                                padding: "2rem",
                            }}
                        >
                            <Typography.Text
                                type="secondary"
                                style={{
                                    fontSize: "12px",
                                }}
                            >
                                Tanggal Assessment
                            </Typography.Text>
                            <br />
                            <DatePicker
                                defaultValue={moment(
                                    "01/01/2015",
                                    dateFormatList[0],
                                )}
                                format={dateFormatList}
                                style={{ width: "100%", marginTop: "10px" }}
                            />
                        </Col> */}
                    </Row>
                </Card>
            </Main>
        </>
    );
};

export default ProcessAssessmentDetail;
