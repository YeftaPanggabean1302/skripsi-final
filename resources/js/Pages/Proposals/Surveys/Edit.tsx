/* eslint-disable @typescript-eslint/naming-convention */
import { Main } from "@/Layouts/Main";
import React, { useState } from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    Alert,
    Button,
    Col,
    Form,
    Row,
    Space,
    Tag,
    Typography,
    notification,
} from "antd";
import Title from "antd/lib/typography/Title";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import {
    EProposalPhaseType,
    EProposalStatus,
    TDataProposalDetail,
    TDataSurvey,
    TFormSurvey,
} from "@/Modules/Proposals";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { docFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataUser } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import DownloadIcon from "@/Components/Icon/DownloadIcon";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";

const schemaDraft: yup.SchemaOf<TFormSurvey> = yup.object().shape({
    condition: yup.string().required("Field tahapan wajib diisi"),
    upload_file: yup.string().required("Field file proses survey wajib diisi"),
    approve: yup.string().required("Field Persetujuan survey wajib diisi"),
    rejected_number: yup.string().when("with_rejected_document", {
        is: 1,
        then: yup.string().required("Field Nomor Surat Penolakan wajib diisi"),
    }),
    with_rejected_document: yup.boolean(),
});

const schemaDone: yup.SchemaOf<{
    upload_file: string;
}> = yup.object().shape({
    upload_file: yup.string().required("Field file proses survey wajib diisi"),
});

type TPropsSurvey = {
    download_template_survey: string;
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
    user: {
        info: TDataUser;
    };
    approval_state_options: SelectOption[];
    is_exists: boolean;
    survey: TDataSurvey;
};

const Edit = (props: TPropsSurvey) => {
    const { permissions } = props.user.info.role;
    const {
        download_template_survey,
        proposal,
        conditions,
        approval_state_options,
        is_exists,
        survey,
    } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isApprove, setIsApprove] = useState(true);

    const isHasPermissionProcess = checkPermission(
        permissions,
        Permission.prosesSurveyLapangan,
    );

    const { handleSubmit, control, setError, watch } = useForm<TFormSurvey>({
        mode: "onChange",
        resolver: yupResolver(
            survey.data.status === EProposalStatus.Draft
                ? schemaDraft
                : schemaDone,
        ),
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.put(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.UpdateSurveyProposal}/${survey.data.id}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
                onError: (err) => {
                    setIsLoading(false);
                    notification["error"]({
                        message: "Error",
                        description: err.message,
                    });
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
        }
    };

    return (
        <>
            <Main title="Edit Proses Survey">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        { label: "Edit Proses Survey", href: null },
                    ]}
                >
                    <BorderedContainer
                        title="Edit Proses Survey"
                        footerActions={[
                            <Row
                                justify="end"
                                style={{ padding: "0.5rem 1.5rem" }}
                            >
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Kembali
                                    </Button>
                                    {isHasPermissionProcess && !is_exists && (
                                        <Button
                                            type="primary"
                                            htmlType="submit"
                                            loading={isLoading}
                                            onClick={onSubmit}
                                        >
                                            Kirim
                                        </Button>
                                    )}
                                </Space>
                            </Row>,
                        ]}
                    >
                        {is_exists ? (
                            <Alert
                                message="Proposal ini telah dilakukan proses survey"
                                type="warning"
                                showIcon
                                style={{ marginBottom: "1rem" }}
                            />
                        ) : (
                            <Row>
                                <Col span={24}>
                                    <Row justify="space-between">
                                        <Col>
                                            <Title level={4}>
                                                {
                                                    proposal.beneficiary_company_name
                                                }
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
                                                style={{
                                                    marginLeft: "0.75rem",
                                                }}
                                            >
                                                {proposal.is_rejected
                                                    ? `Ditolak`
                                                    : `${
                                                          proposal.status_fsa ||
                                                          "Proses"
                                                      } ${
                                                          proposal.phase ===
                                                          EProposalPhaseType.DONE
                                                              ? ""
                                                              : proposal.phase
                                                      }`}
                                            </Tag>
                                        </Col>
                                    </Row>
                                    <Row
                                        gutter={[0, 8]}
                                        style={{ marginTop: "0.875rem" }}
                                    >
                                        <Col
                                            className="hidden-lg"
                                            span={7}
                                            lg={3}
                                        >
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
                                                    ? `Ditolak`
                                                    : `${
                                                          proposal.status_fsa ||
                                                          "Proses"
                                                      } ${
                                                          proposal.phase ===
                                                          EProposalPhaseType.DONE
                                                              ? ""
                                                              : proposal.phase
                                                      }`}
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
                                        disabled={
                                            !isHasPermissionProcess || isLoading
                                        }
                                        style={{ width: "100%" }}
                                        onFinish={onSubmit}
                                        layout="vertical"
                                    >
                                        <Row style={{ marginTop: "2rem" }}>
                                            {!proposal.is_draft ? (
                                                <>
                                                    <Col span={7} lg={3}>
                                                        <Typography.Text type="secondary">
                                                            Tahapan
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15} lg={21}>
                                                        <Typography.Text>
                                                            {
                                                                survey.data
                                                                    .condition
                                                            }
                                                        </Typography.Text>
                                                    </Col>
                                                </>
                                            ) : (
                                                <Col
                                                    span={24}
                                                    md={16}
                                                    lg={8}
                                                    className="gutter-row"
                                                >
                                                    <ControlledSelectInput
                                                        name="condition"
                                                        label="Tahapan"
                                                        control={control}
                                                        placeholder="Tahapan"
                                                        options={conditions}
                                                    />
                                                </Col>
                                            )}
                                        </Row>
                                        <Row style={{ marginTop: "3.75rem" }}>
                                            <Col span={24} lg={12}>
                                                <Row>
                                                    <Col
                                                        span={24}
                                                        md={16}
                                                        lg={{ span: "auto" }}
                                                    >
                                                        <Title
                                                            level={5}
                                                            style={{
                                                                margin: "5px 1rem 5px 0",
                                                            }}
                                                        >
                                                            Final File Survey
                                                        </Title>
                                                    </Col>
                                                    <Col
                                                        span={24}
                                                        md={16}
                                                        lg={{ span: "auto" }}
                                                    >
                                                        <ControlledFileInput
                                                            accept={docFileType}
                                                            placeholder="Upload File"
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
                                                            {...(survey.data
                                                                .attachments
                                                                .length > 0
                                                                ? {
                                                                      defaultFileList:
                                                                          [
                                                                              {
                                                                                  uid: survey.data.id.toFixed(),
                                                                                  status: "done",
                                                                                  name: survey
                                                                                      .data
                                                                                      .attachments[0]
                                                                                      .upload_file,
                                                                                  url: survey
                                                                                      .data
                                                                                      .attachments[0]
                                                                                      .upload_file_url,
                                                                                  preview:
                                                                                      survey
                                                                                          .data
                                                                                          .attachments[0]
                                                                                          .upload_file_url,
                                                                              },
                                                                          ],
                                                                  }
                                                                : {})}
                                                        />
                                                    </Col>
                                                </Row>
                                            </Col>
                                            <Col
                                                span={24}
                                                md={16}
                                                lg={12}
                                                style={{ textAlign: "end" }}
                                            >
                                                <Row justify="end">
                                                    <Col
                                                        span={24}
                                                        lg={{ span: "auto" }}
                                                    >
                                                        <Button
                                                            target="_blank"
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
                                                            style={{
                                                                color: "#007AA9",
                                                                borderColor:
                                                                    "#007AA9",
                                                                width: "100%",
                                                            }}
                                                            href={
                                                                download_template_survey
                                                            }
                                                        >
                                                            Download Template
                                                            Survey
                                                        </Button>
                                                    </Col>
                                                </Row>
                                            </Col>
                                        </Row>

                                        {/* start input penolakan */}
                                        {survey.data.status ===
                                            EProposalStatus.Draft && (
                                            <Col>
                                                <Row
                                                    style={{
                                                        marginTop: "1.5rem",
                                                        backgroundColor:
                                                            "#F5F6FF",
                                                        padding:
                                                            "1.5rem 1.5rem 0",
                                                    }}
                                                >
                                                    <Col
                                                        span={24}
                                                        lg={12}
                                                        style={{
                                                            display:
                                                                "inline-flex",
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
                                                                    onSelect={(
                                                                        e,
                                                                    ) =>
                                                                        handleOnChangeApprove(
                                                                            e,
                                                                        )
                                                                    }
                                                                />
                                                            </Col>

                                                            {!isApprove && (
                                                                <>
                                                                    <Col
                                                                        span={
                                                                            24
                                                                        }
                                                                    >
                                                                        <ControlledCheckboxInput
                                                                            control={
                                                                                control
                                                                            }
                                                                            name="with_rejected_document"
                                                                            label="Surat Penolakan"
                                                                        />
                                                                    </Col>
                                                                    {watch(
                                                                        "with_rejected_document",
                                                                    ) && (
                                                                        <>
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
                                                                                    label="Nomor Surat Penolakan"
                                                                                    placeholder="Nomor Surat"
                                                                                />
                                                                            </Col>
                                                                        </>
                                                                    )}
                                                                </>
                                                            )}
                                                        </Row>
                                                    </Col>
                                                </Row>
                                            </Col>
                                        )}
                                        {/* end input penolakan */}
                                    </Form>
                                </Col>
                            </Row>
                        )}
                    </BorderedContainer>
                </MainContent>
            </Main>
        </>
    );
};

export default Edit;
