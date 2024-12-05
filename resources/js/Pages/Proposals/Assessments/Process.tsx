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
import * as yup from "yup";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { allFileType, docFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import {
    EAssessmentType,
    TFormAssessmentWithApproval,
} from "@/Modules/Proposals/Entity/Assessment";
import { TDataProposalDetail } from "@/Modules/Proposals";
import { EApprovalState } from "@/Modules/Approvals";
import PercentageCheckbox from "@/Components/Form/Inputs/PercentageCheckbox";
import {
    anyComma,
    checkPermission,
    each3Digits,
    toCurrency,
} from "@/Utils/utils";
import { toCapitalCase } from "@/Utils/string";
import { Permission } from "@/Enums/Permission";
import { TDataUser } from "@/Modules/User";
import { assessmentTypeOption } from "@/Modules/Proposals/Data/Assessment";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ControlledNumberInput from "@/Components/Form/ControlledInputs/ControlledNumberInput";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import DownloadIcon from "@/Components/Icon/DownloadIcon";

type TPropsAssessment = {
    download_template_assessment: string;
    proposal: TDataProposalDetail;
    handover_types: SelectOption[];
    user: {
        info: TDataUser;
    };
    approval_state_options: SelectOption[];
    is_exists: boolean;
};

const Process = (props: TPropsAssessment) => {
    const {
        download_template_assessment,
        proposal,
        approval_state_options,
        is_exists,
        user,
    } = props;

    const schema: yup.SchemaOf<TFormAssessmentWithApproval> = yup
        .object()
        .shape({
            handover_type: yup
                .string()
                .required("Field tipe penyerahan wajib diisi"),
            stage_percentage: yup.array().when("handover_type", {
                is: EAssessmentType.Termin,
                then: yup
                    .array()
                    .test({
                        message: "Field prosentase tahapan wajib diisi",
                        test: (arr) => !!arr?.length,
                    })
                    .test({
                        message: "Field Prosentase is not added equals to 100%",
                        test: (arr) =>
                            arr &&
                            arr.reduce((a, c) => a + Number(c), 0) === 100,
                    }),
            }),
            approved_budget: yup
                .number()
                .typeError("Field anggaran disetujui wajib diisi")
                .min(
                    1,
                    "Field anggaran disetujui tidak boleh kurang dari sama dengan 0",
                )
                .max(
                    proposal.proposed_budget,
                    `Field anggaran disetujui tidak boleh lebih dari ${String(
                        proposal.proposed_budget,
                    ).replace(each3Digits, ".")}`,
                )
                .required("Field anggaran disetujui wajib diisi"),
            upload_file: yup
                .string()
                .required("Field file assessment wajib diisi"),
            approve: yup.string().required("Field Persetujuan wajib diisi"),
            with_rejected_document: yup.boolean(),
            rejected_number: yup.string().when("is_generate", {
                is: 1,
                then: yup.string().required(),
            }),
        });

    const { permissions } = user.info.role;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isRejected, setIsRejected] = useState(false);
    const isHasPermissionProcess = checkPermission(
        permissions,
        Permission.prosesAssessment,
    );

    const { handleSubmit, control, setError, watch } =
        useForm<TFormAssessmentWithApproval>({
            mode: "onChange",
            resolver: yupResolver(schema),
            defaultValues: {},
        });

    const onSubmit = handleSubmit((data) => {
        const payload = {
            ...data,
            stage_percentage:
                data.handover_type === EAssessmentType.Termin
                    ? data.stage_percentage.join(",")
                    : undefined,
        };
        setIsLoading(true);
        Inertia.post(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.ProcessAssessmentProposal}`,
            payload,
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
        if (value === EApprovalState.Rejected) {
            setIsRejected(true);
        } else {
            setIsRejected(false);
        }
    };

    return (
        <>
            <Main title="Form Proses Assessment">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        { label: "Form Proses Assessment", href: null },
                    ]}
                >
                    <BorderedContainer
                        title="Form Proses Assessment"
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
                                        <>
                                            <Button
                                                type="primary"
                                                htmlType="button"
                                                loading={isLoading}
                                                onClick={onSubmit}
                                            >
                                                Kirim
                                            </Button>
                                        </>
                                    )}
                                </Space>
                            </Row>,
                        ]}
                    >
                        {is_exists ? (
                            <Alert
                                message="Proposal ini telah dilakukan proses assessment"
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
                                                        proposal.status_assessment ||
                                                            "Proses"
                                                    ]
                                                }
                                                style={{
                                                    marginLeft: "0.75rem",
                                                }}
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
                                        <Col span={8} lg={3}>
                                            <Typography.Text type="secondary">
                                                Sektor
                                            </Typography.Text>
                                        </Col>
                                        <Col span={14} lg={21}>
                                            <Typography.Text>
                                                {proposal.sector_name}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                    <Row
                                        gutter={[0, 8]}
                                        style={{ marginTop: "0.5rem" }}
                                    >
                                        <Col span={8} lg={3}>
                                            <Typography.Text type="secondary">
                                                Judul Proposal
                                            </Typography.Text>
                                        </Col>
                                        <Col span={14} lg={21}>
                                            <Typography.Text>
                                                {proposal.title}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                    <Row
                                        gutter={[0, 8]}
                                        style={{ marginTop: "0.5rem" }}
                                    >
                                        <Col span={8} lg={3}>
                                            <Typography.Text type="secondary">
                                                Alamat
                                            </Typography.Text>
                                        </Col>
                                        <Col span={14} lg={21}>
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

                                    <Form
                                        form={form}
                                        labelAlign="left"
                                        colon={false}
                                        style={{ width: "100%" }}
                                        onFinish={onSubmit}
                                        disabled={
                                            !isHasPermissionProcess || isLoading
                                        }
                                        layout="vertical"
                                    >
                                        <Row style={{ marginTop: "1.5rem" }}>
                                            <Col span={24}>
                                                <Title level={5}>
                                                    Penyerahan
                                                </Title>
                                            </Col>
                                        </Row>
                                        <Row
                                            style={{ marginTop: "0.5rem" }}
                                            gutter={24}
                                        >
                                            <Col
                                                span={24}
                                                lg={12}
                                                className="gutter-row"
                                            >
                                                <ControlledSelectInput
                                                    name="handover_type"
                                                    label="Tipe Penyerahan"
                                                    control={control}
                                                    placeholder="Pilih Tipe Penyerahan"
                                                    options={
                                                        assessmentTypeOption
                                                    }
                                                    required
                                                />
                                            </Col>
                                            <Col
                                                span={24}
                                                lg={12}
                                                className="gutter-row"
                                            >
                                                <ControlledNumberInput
                                                    name="approved_budget"
                                                    label="Anggaran Disetujui"
                                                    control={control}
                                                    placeholder="Anggaran Disetujui"
                                                    required
                                                    formatter={(value) =>
                                                        `${value}`?.replace(
                                                            each3Digits,
                                                            ".",
                                                        )
                                                    }
                                                    parser={(value) =>
                                                        value?.replace(
                                                            anyComma,
                                                            "",
                                                        )
                                                    }
                                                    style={{
                                                        width: "100%",
                                                    }}
                                                />
                                            </Col>
                                        </Row>
                                        {watch("handover_type") ===
                                            EAssessmentType.Termin && (
                                            <Row gutter={24}>
                                                <Col span={24} lg={12}>
                                                    <Controller
                                                        name="stage_percentage"
                                                        control={control}
                                                        render={({
                                                            field,
                                                            fieldState: {
                                                                error,
                                                            },
                                                        }) => (
                                                            <Form.Item
                                                                label="Prosentase Tahapan"
                                                                name="stage_percentage"
                                                                extra="Tekan enter setelah memasukan angka prosentase"
                                                                validateStatus={
                                                                    !!error
                                                                        ? "error"
                                                                        : ""
                                                                }
                                                                help={
                                                                    error &&
                                                                    error.message
                                                                }
                                                            >
                                                                <PercentageCheckbox
                                                                    label="Prosentase Tahapan"
                                                                    onlyChecked
                                                                    {...field}
                                                                />
                                                            </Form.Item>
                                                        )}
                                                    />
                                                </Col>
                                            </Row>
                                        )}
                                        <Row style={{ marginTop: "2rem" }}>
                                            {/*3. add another children Row Col*/}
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
                                                            Final File
                                                            Assessment
                                                        </Title>
                                                    </Col>
                                                    <Col
                                                        span={24}
                                                        md={16}
                                                        lg={{ span: "auto" }}
                                                    >
                                                        {/* <ControlledFileInput
                                                            accept={allFileType}
                                                            placeholder="Upload File"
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
                                                        /> */}
                                                    </Col>
                                                </Row>
                                            </Col>
                                            {/*4. add another breakpoint*/}
                                            <Col
                                                span={24}
                                                md={16}
                                                lg={12}
                                                style={{ textAlign: "end" }}
                                            >
                                                {/*5. add another Row Col and add style width 100% to the button*/}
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
                                                                download_template_assessment
                                                            }
                                                        >
                                                            Download Template
                                                            Assessment
                                                        </Button>
                                                    </Col>
                                                </Row>
                                            </Col>
                                        </Row>

                                        {/* Input Approval */}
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
                                                            marginRight: "12px",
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
                                                            control={control}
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
                                                                    name="with_rejected_document"
                                                                    label="Surat Penolakan"
                                                                />
                                                            </Col>
                                                            {watch(
                                                                "with_rejected_document",
                                                            ) && (
                                                                <Col span={24}>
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

export default Process;
