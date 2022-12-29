import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    Button,
    Card,
    Col,
    Form,
    InputNumber,
    Row,
    Select,
    Space,
    Tag,
    Typography,
} from "antd";
import Title from "antd/lib/typography/Title";
import * as yup from "yup";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { docFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { useServerFormError } from "@/Utils/error";
import {
    EAssessmentType,
    TDataAssessmentDetail,
    TFormAssessment,
} from "@/Modules/Proposals/Entity/Assessment";
import { TDataProposalDetail } from "@/Modules/Proposals";
import { EApprovalState } from "@/Modules/Approvals";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import PercentageCheckbox from "@/Components/Form/Inputs/PercentageCheckbox";
import {
    checkPermission,
    createYupSync,
    each3Digits,
    toCurrency,
} from "@/Utils/utils";
import { toCapitalCase } from "@/Utils/string";
import { TDataUser } from "@/Modules/User";
import { Permission } from "@/Enums/Permission";
import { assessmentTypeOption } from "@/Modules/Proposals/Data/Assessment";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import BorderedContainer from "@/Components/Container/BorderedContainer";

type TPropsAssessment = {
    download_template_assessment: string;
    proposal: TDataProposalDetail;
    handover_types: SelectOption[];
    assessment: TDataAssessmentDetail;
    handover_methods: SelectOption[];
    user: {
        info: TDataUser;
    };
};

const EditAssessmentDetail = (props: TPropsAssessment) => {
    const { permissions } = props.user.info.role;
    const { download_template_assessment, proposal, assessment } = props;

    const schema: yup.SchemaOf<TFormAssessment> = yup.object().shape({
        handover_type: yup
            .string()
            .required("Field tipe penyerahan wajib diisi"),
        stage_percentage: yup.array().when("handover_type", {
            is: EAssessmentType.Termin,
            then: yup
                .array()
                .test({
                    message: "Field prosentase tahapan wajib diisi",
                    test: (arr) => {
                        return !!arr?.length;
                    },
                })
                .test({
                    message: "Field Prosentase is not added equals to 100%",
                    test: (arr) =>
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
        upload_file: yup.string().nullable(),
    });

    const yupSync = createYupSync(schema);
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isDraftLoading, setIsDraftLoading] = React.useState(false);
    const watchHandoverType = Form.useWatch("handover_type", form);
    const isHasPermissionEdit = checkPermission(
        permissions,
        Permission.editAssessment,
    );

    const onSubmit = async () => {
        await form.validateFields();
        const data = form.getFieldsValue();

        const payload = {
            ...data,
            stage_percentage:
                data.handover_type === EAssessmentType.Termin
                    ? data.stage_percentage.join(",")
                    : undefined,
        };
        setIsLoading(true);
        Inertia.put(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.UpdateAssessmentProposal}/${assessment.id}`,
            payload,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const onSubmitDraft = async () => {
        await form.validateFields();
        const data = form.getFieldsValue();

        const payload = {
            ...data,
            stage_percentage:
                data.handover_type === EAssessmentType.Termin
                    ? data.stage_percentage.join(",")
                    : undefined,
            is_draft: true,
        };
        setIsDraftLoading(true);
        Inertia.put(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.UpdateAssessmentProposal}/${assessment.id}`,
            payload,
            {
                onFinish: () => {
                    setIsDraftLoading(false);
                },
            },
        );
    };

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleCancel = () => {
        Inertia.replace(`${Route.Proposals}/${proposal.id}`);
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
                                    {isHasPermissionEdit && (
                                        <>
                                            <Button
                                                type="default"
                                                htmlType="button"
                                                loading={isDraftLoading}
                                                onClick={onSubmitDraft}
                                            >
                                                Draft
                                            </Button>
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
                                <Row style={{ marginTop: "0.5rem" }}>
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
                                <Row style={{ marginTop: "0.5rem" }}>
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
                                    disabled={!isHasPermissionEdit}
                                    onFinish={onSubmit}
                                    layout="vertical"
                                    initialValues={{
                                        // handover_method: assessment.handover_method,
                                        handover_type: assessment.handover_type,
                                        stage_percentage:
                                            assessment.stage_percentage?.split(
                                                ",",
                                            ),
                                        approved_budget:
                                            assessment.approved_budget,
                                        upload_file: null,
                                    }}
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
                                        <Col
                                            span={24}
                                            lg={12}
                                            className="gutter-row"
                                        >
                                            <Form.Item
                                                rules={[
                                                    yupSync("handover_type"),
                                                ]}
                                                name="handover_type"
                                                label="Tipe Penyerahan"
                                            >
                                                <Select
                                                    placeholder="PIlih tipe penyerahan"
                                                    options={
                                                        assessmentTypeOption
                                                    }
                                                />
                                            </Form.Item>
                                        </Col>
                                        <Col
                                            span={24}
                                            lg={12}
                                            className="gutter-row"
                                        >
                                            <Form.Item
                                                rules={[
                                                    yupSync("approved_budget"),
                                                ]}
                                                name="approved_budget"
                                                label="Anggaran Disetujui"
                                            >
                                                <InputNumber
                                                    placeholder="Anggaran Disetujui"
                                                    formatter={(value) =>
                                                        `${value}`?.replace(
                                                            /\B(?=(\d{3})+(?!\d))/g,
                                                            ",",
                                                        )
                                                    }
                                                    parser={(value) =>
                                                        value?.replace(
                                                            /\$\s?|(,*)/g,
                                                            "",
                                                        )
                                                    }
                                                    style={{ width: "100%" }}
                                                />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    {watchHandoverType ===
                                        EAssessmentType.Termin && (
                                        <Row gutter={24}>
                                            <Col span={24} lg={12}>
                                                <Title level={5}>
                                                    Prosentase Tahapan
                                                </Title>
                                                <Form.Item
                                                    rules={[
                                                        yupSync(
                                                            "stage_percentage",
                                                        ),
                                                    ]}
                                                    name="stage_percentage"
                                                    extra="Tekan enter setelah memasukan angka prosentase"
                                                >
                                                    <PercentageCheckbox
                                                        onlyChecked
                                                    />
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                    )}

                                    <Row style={{ marginTop: "2rem" }}>
                                        <Col span="24" lg={{ span: "auto" }}>
                                            <Typography.Text
                                                style={{
                                                    fontSize: "16px",
                                                    marginTop: "2px",
                                                    marginRight: "1rem",
                                                    lineHeight: "40px",
                                                }}
                                            >
                                                File Assessment
                                            </Typography.Text>
                                        </Col>
                                        <Col flex="auto">
                                            <Form.Item
                                                rules={[yupSync("upload_file")]}
                                                name="upload_file"
                                                style={{
                                                    flexDirection: "row",
                                                }}
                                            >
                                                <UploadTemplateInput
                                                    accept={docFileType}
                                                    module="proposal-assessment"
                                                    prefix="attachment"
                                                    placeholder="Tambah File"
                                                    templateUrl={
                                                        download_template_assessment
                                                    }
                                                    defaultFileList={[
                                                        {
                                                            name: assessment
                                                                .attachments[0]
                                                                .upload_file,
                                                            url: assessment
                                                                .attachments[0]
                                                                .upload_file_url,
                                                            uid: assessment
                                                                .attachments[0]
                                                                .upload_file,
                                                        },
                                                    ]}
                                                />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                </Form>
                            </Col>
                        </Row>
                    </BorderedContainer>
                </MainContent>
            </Main>
        </>
    );
};

export default EditAssessmentDetail;
