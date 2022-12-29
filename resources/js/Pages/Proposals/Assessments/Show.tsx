import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Button, Card, Col, Form, Row, Space, Tag, Typography } from "antd";
import Title from "antd/lib/typography/Title";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { pdfFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import {
    TFormApprovalAssessment,
    TDataAssessmentDetail,
    TUploadFinalAssessment,
} from "@/Modules/Proposals/Entity/Assessment";
import { EProposalStatus, TDataProposalDetail } from "@/Modules/Proposals";
import { EApprovalState } from "@/Modules/Approvals";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import { Link } from "@inertiajs/inertia-react";
import { toCapitalCase } from "@/Utils/string";
import { TDataUser } from "@/Modules/User";
import { checkPermission, toCurrency } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import FileInfo from "@/Components/Text/FileInfo";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import BorderedContainer from "@/Components/Container/BorderedContainer";

const schema: yup.SchemaOf<TFormApprovalAssessment> = yup.object().shape({
    approve: yup.string().required("Field Persetujuan wajib diisi"),
    notes: yup.string().when("approve", {
        is: EApprovalState.Feedback,
        then: yup.string().required("Field catatan wajib diisi"),
    }),
    is_generate: yup.boolean(),
    rejected_number: yup.string().when("is_generate", {
        is: 1,
        then: yup.string().required(),
    }),
});

const schemaUploadFinal: yup.SchemaOf<TUploadFinalAssessment> = yup
    .object()
    .shape({
        upload_file: yup.string().required("Field upload final wajib diisi"),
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
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isRejected, setIsRejected] = React.useState(false);
    const [isFeedback, setIsFeedback] = React.useState(false);

    const { handleSubmit, control, setError, watch } = useForm<
        TFormApprovalAssessment | TUploadFinalAssessment
    >({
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
            <Main title="Detail Assessment">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        { label: "Detail Assessment", href: null },
                    ]}
                >
                    <BorderedContainer
                        title="Form Assessment"
                        footerActions={[
                            <Row
                                justify="end"
                                style={{ padding: "0.5rem 1.5rem" }}
                            >
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Kembali
                                    </Button>
                                    {assessment.status ===
                                        EProposalStatus.Draft &&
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
                                        ) && (
                                            <Button
                                                type="primary"
                                                htmlType="button"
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
                        <Row>
                            <Col span={24}>
                                <Row justify="space-between">
                                    <Col>
                                        <Title level={4}>
                                            {proposal.beneficiary_company_name}
                                        </Title>
                                    </Col>
                                    <Col
                                        style={{ display: "none" }}
                                        className="visible-lg"
                                    >
                                        <Typography.Text type="secondary">
                                            Status :
                                        </Typography.Text>

                                        <Tag
                                            color={
                                                statusProposalColors[
                                                    proposal.status_assessment ||
                                                        "Proses"
                                                ]
                                            }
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
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.875rem" }}
                                >
                                    <Col className="hidden-lg" span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Status
                                        </Typography.Text>
                                    </Col>
                                    <Col
                                        className="hidden-lg"
                                        span={15}
                                        lg={21}
                                    >
                                        <Tag
                                            color={
                                                statusProposalColors[
                                                    proposal.status_assessment ||
                                                        "Proses"
                                                ]
                                            }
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
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Sektor
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {proposal.sector_name}
                                        </Typography.Text>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.5rem" }}
                                >
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Judul Proposal
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {proposal.title}
                                        </Typography.Text>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.5rem" }}
                                >
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Alamat
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {proposal.beneficiary_address}
                                        </Typography.Text>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.5rem" }}
                                >
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Anggaran Usulan
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {toCurrency(
                                                proposal.proposed_budget,
                                            )}
                                        </Typography.Text>
                                    </Col>
                                </Row>
                                <Row
                                    gutter={[0, 8]}
                                    style={{ marginTop: "0.5rem" }}
                                >
                                    <Col span={7} lg={3}>
                                        <Typography.Text type="secondary">
                                            Anggaran Disetujui
                                        </Typography.Text>
                                    </Col>
                                    <Col span={15} lg={21}>
                                        <Typography.Text>
                                            {toCurrency(
                                                proposal.approved_budget,
                                            )}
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
                                    disabled={isLoading}
                                >
                                    <Row style={{ marginTop: "1.5rem" }}>
                                        <Col span={24}>
                                            <Title level={5}>Penyerahan</Title>
                                        </Col>
                                    </Row>
                                    <Row
                                        style={{ marginTop: "0.5rem" }}
                                        gutter={24}
                                    >
                                        <Col span={12}>
                                            <Typography.Text type="secondary">
                                                Tipe Penyerahan
                                            </Typography.Text>
                                            <div>
                                                {assessment.handover_type ===
                                                "Lumpsum"
                                                    ? "Pembayaran Penuh"
                                                    : assessment.handover_type}
                                            </div>
                                        </Col>
                                    </Row>
                                    {assessment.stage_percentage && (
                                        <Row style={{ marginTop: "1.5rem" }}>
                                            <Col span={24}>
                                                <Typography.Text type="secondary">
                                                    Prosentase Tahapan
                                                </Typography.Text>
                                                {assessment.stage_percentage
                                                    .split(",")
                                                    .map(
                                                        (procentase, index) => (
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
                                                        ),
                                                    )}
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
                                        ) && (
                                            <Row
                                                style={{
                                                    marginTop: "1.5rem",
                                                    backgroundColor: "#F5F6FF",
                                                    padding: "1.5rem 1.5rem 0",
                                                }}
                                            >
                                                <Col
                                                    span={24}
                                                    lg={12}
                                                    style={{
                                                        display: "inline-flex",
                                                    }}
                                                >
                                                    <Row
                                                        style={{
                                                            width: "100%",
                                                        }}
                                                    >
                                                        <Col
                                                            span={24}
                                                            style={{
                                                                marginRight:
                                                                    "12px",
                                                            }}
                                                        >
                                                            <Typography.Text
                                                                style={{
                                                                    marginBottom:
                                                                        "5px",
                                                                }}
                                                            >
                                                                Persetujuan
                                                                Assessment
                                                            </Typography.Text>
                                                            <ControlledSelectInput
                                                                name="approve"
                                                                label=""
                                                                control={
                                                                    control
                                                                }
                                                                placeholder="Pilih Persetujuan Assessment"
                                                                options={
                                                                    approval_state_options
                                                                }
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

                                                        {isRejected && (
                                                            <>
                                                                <Col span={24}>
                                                                    <ControlledCheckboxInput
                                                                        control={
                                                                            control
                                                                        }
                                                                        name="is_generate"
                                                                        label="Surat Penolakan"
                                                                    />
                                                                </Col>
                                                                {watch(
                                                                    "is_generate",
                                                                ) && (
                                                                    <Col
                                                                        span={
                                                                            24
                                                                        }
                                                                    >
                                                                        <ControlledTextInput
                                                                            control={
                                                                                control
                                                                            }
                                                                            labelCol={{
                                                                                xs: 24,
                                                                            }}
                                                                            name="rejected_number"
                                                                            label="Nomor Surat"
                                                                            placeholder="Nomor Surat"
                                                                        />
                                                                    </Col>
                                                                )}
                                                            </>
                                                        )}

                                                        {isFeedback && (
                                                            <>
                                                                <Col span={24}>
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
                                                                </Col>
                                                            </>
                                                        )}
                                                    </Row>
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
                                                <Row gutter={16}>
                                                    <Col>
                                                        <Typography.Text>
                                                            Kesimpulan :
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col>
                                                        <Typography.Text
                                                            style={{
                                                                color: "#BD5B52",
                                                            }}
                                                        >
                                                            Assessment Tidak
                                                            Dilanjutkan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col>
                                                        <a
                                                            href={
                                                                assessment
                                                                    .approvals[0]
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
                                                                Download Surat
                                                                Penolakan
                                                            </Typography.Text>
                                                        </a>
                                                    </Col>
                                                </Row>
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
                                                        span={24}
                                                        md={{ span: "auto" }}
                                                    >
                                                        <Typography.Text
                                                            style={{
                                                                marginBottom:
                                                                    "5px",
                                                            }}
                                                        >
                                                            Upload Final
                                                            Assessment
                                                        </Typography.Text>
                                                        <ControlledFileInput
                                                            accept={pdfFileType}
                                                            placeholder="Tambah File"
                                                            label=""
                                                            control={control}
                                                            name="upload_file"
                                                            labelCol={{
                                                                xs: 24,
                                                            }}
                                                            module="proposal-assessment"
                                                            prefix="final"
                                                            uploadProps={{
                                                                className:
                                                                    "upload-file-responsive",
                                                            }}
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
                                                    label="Lampiran Assessment"
                                                    title={
                                                        assessment
                                                            .attachments[0]
                                                            .upload_file
                                                    }
                                                    link={
                                                        assessment
                                                            .attachments[0]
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

                                {assessment.status ===
                                    EProposalStatus?.Feedback &&
                                    checkPermission(
                                        permissions,
                                        Permission.editAssessment,
                                    ) && (
                                        <>
                                            <Row
                                                style={{ marginTop: "1.5rem" }}
                                            >
                                                <Col span={24}>
                                                    <Title level={5}>
                                                        Masukan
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
                        </Row>
                    </BorderedContainer>
                </MainContent>
            </Main>
        </>
    );
};

export default ProcessAssessmentDetail;
