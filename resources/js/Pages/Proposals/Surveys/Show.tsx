import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Button, Col, Form, Row, Space, Tag, Typography } from "antd";
import Title from "antd/lib/typography/Title";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import {
    TDataProposalDetail,
    TDataSurvey,
    TApprovalSurvey,
    TUploadFinalSurvey,
    EProposalStatus,
} from "@/Modules/Proposals";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { pdfFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataUser } from "@/Modules/User";
import { toCapitalCase } from "@/Utils/string";
import FileInfo from "@/Components/Text/FileInfo";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import BorderedContainer from "@/Components/Container/BorderedContainer";

const schemaApproval: yup.SchemaOf<TApprovalSurvey> = yup.object().shape({
    approve: yup.string().required("Field Persetujuan wajib diisi"),
    is_generate: yup.boolean(),
    rejected_number: yup.string().when("is_generate", {
        is: 1,
        then: yup.string().required(),
    }),
});

const schemaUploadFinal: yup.SchemaOf<TUploadFinalSurvey> = yup.object().shape({
    upload_file: yup.string().required("Field upload final wajib diisi"),
});

type TPropsSurvey = {
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
    survey: TDataSurvey;
    approval_state_options: SelectOption[];
    user: {
        info: TDataUser;
    };
};

const ApprovalSurveyDetail = (props: TPropsSurvey) => {
    const { permissions } = props.user.info.role;
    const { proposal, survey, approval_state_options } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isApprove, setIsApprove] = React.useState(true);

    const { handleSubmit, control, setError, setValue, watch } = useForm<
        TApprovalSurvey | TUploadFinalSurvey
    >({
        mode: "onChange",
        resolver:
            !proposal.is_rejected &&
            survey.data.status === EProposalStatus.UploadFinal
                ? yupResolver(schemaUploadFinal)
                : yupResolver(schemaApproval),
    });

    const onSubmitApproval = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.ApprovalSurveyProposal}/${survey.data.id}`,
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
            `${Route.Proposals}/${proposal.id}${EndpointRoute.FinalUploadSurveyProposal}/${survey.data.id}`,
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
        if (value === "Ditolak") {
            setIsApprove(false);
        } else {
            setIsApprove(true);
            setValue("upload_file", "");
        }
    };

    return (
        <>
            <Main title="Detail Survey">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        { label: "Detail Survey", href: null },
                    ]}
                >
                    <BorderedContainer
                        title="Form Survey"
                        footerActions={[
                            <Row
                                justify="end"
                                style={{ padding: "0.5rem 1.5rem" }}
                            >
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Kembali
                                    </Button>

                                    {(!proposal.is_rejected &&
                                        survey.data.status ===
                                            EProposalStatus.Approval &&
                                        checkPermission(
                                            permissions,
                                            Permission.keputusanSurveyLapangan,
                                        ) && (
                                            <Button
                                                type="primary"
                                                htmlType="button"
                                                loading={isLoading}
                                                onClick={onSubmitApproval}
                                            >
                                                Kirim
                                            </Button>
                                        )) ||
                                        (!proposal.is_rejected &&
                                            survey.data.status ===
                                                EProposalStatus.UploadFinal &&
                                            checkPermission(
                                                permissions,
                                                Permission.uploadSurveyLapanganFinal,
                                            ) && (
                                                <Button
                                                    type="primary"
                                                    htmlType="button"
                                                    loading={isLoading}
                                                    onClick={
                                                        onSubmitFinalUpload
                                                    }
                                                >
                                                    Kirim
                                                </Button>
                                            ))}
                                </Space>
                            </Row>,
                        ]}
                    >
                        <Row>
                            <Col span={24}>
                                <Row justify="space-between">
                                    <Col>
                                        <Title level={4}>
                                            {proposal.title}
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
                                                    proposal.status_survey ||
                                                        "Proses"
                                                ]
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {proposal.is_rejected
                                                ? EProposalStatus.Rejected
                                                : `${
                                                      proposal.status_survey ||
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
                                                    proposal.status_survey ||
                                                        "Proses"
                                                ]
                                            }
                                        >
                                            {proposal.is_rejected
                                                ? EProposalStatus.Rejected
                                                : `${
                                                      proposal.status_survey ||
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
                                <Form
                                    form={form}
                                    labelCol={{ span: 3 }}
                                    labelAlign="left"
                                    colon={false}
                                    style={{ width: "100%" }}
                                    layout="vertical"
                                    disabled={isLoading}
                                >
                                    <Row style={{ marginTop: "2rem" }}>
                                        <Col
                                            span={24}
                                            style={{ marginBottom: "0.5rem" }}
                                        >
                                            <b>Tahapan</b>
                                        </Col>
                                        <Col span={24}>
                                            {survey.data.condition}
                                        </Col>
                                    </Row>

                                    {!proposal.is_rejected &&
                                        survey.data.status ===
                                            EProposalStatus.Approval &&
                                        checkPermission(
                                            permissions,
                                            Permission.keputusanSurveyLapangan,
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
                                                                Survey
                                                            </Typography.Text>
                                                            <ControlledSelectInput
                                                                name="approve"
                                                                label=""
                                                                control={
                                                                    control
                                                                }
                                                                placeholder="Pilih Persetujuan Survey"
                                                                options={
                                                                    approval_state_options
                                                                }
                                                                disabled={
                                                                    isLoading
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
                                                        {!isApprove && (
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
                                                            Survey Tidak
                                                            Dilanjutkan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col>
                                                        <a
                                                            href={
                                                                survey.data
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
                                        survey.data.status ===
                                            EProposalStatus.UploadFinal &&
                                        checkPermission(
                                            permissions,
                                            Permission.uploadSurveyLapanganFinal,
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
                                                            Upload Final Survey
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
                                                            module="proposal-survey"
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

                                    {survey.data.status ===
                                        EProposalStatus.Approval && (
                                        <Row style={{ marginTop: "3rem" }}>
                                            <Col span={24}>
                                                <FileInfo
                                                    label="Lampiran Survey"
                                                    title={
                                                        survey.data
                                                            .attachments[0]
                                                            ?.upload_file
                                                    }
                                                    link={
                                                        survey.data
                                                            .attachments[0]
                                                            ?.upload_file_url
                                                    }
                                                />
                                            </Col>
                                        </Row>
                                    )}

                                    {survey.data.status ===
                                        EProposalStatus.Rejected && (
                                        <div style={{ marginTop: "3rem" }}>
                                            <FileInfo
                                                label="Lampiran Survey"
                                                title={
                                                    survey.data.approvals[0]
                                                        ?.attachment
                                                        ?.upload_file
                                                }
                                            />
                                        </div>
                                    )}
                                </Form>
                            </Col>
                        </Row>
                    </BorderedContainer>
                </MainContent>
            </Main>
        </>
    );
};

export default ApprovalSurveyDetail;
