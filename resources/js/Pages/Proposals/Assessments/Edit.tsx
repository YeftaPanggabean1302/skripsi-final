/* eslint-disable @typescript-eslint/naming-convention */
import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    Button,
    Card,
    Col,
    DatePicker,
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
import moment from "moment";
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
import { checkPermission, createYupSync } from "@/Utils/utils";
import { toCapitalCase } from "@/Utils/string";
import { TDataUser } from "@/Modules/User";
import { Permission } from "@/Enums/Permission";
import { assessmentTypeOption } from "@/Modules/Proposals/Data/Assessment";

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
    const {
        download_template_assessment,
        proposal,
        handover_types,
        handover_methods,
        assessment,
    } = props;

    const schema: yup.SchemaOf<TFormAssessment> = yup.object().shape({
        handover_type: yup
            .string()
            .required("Field tipe penyerahan wajib diisi"),
        // handover_method: yup.string().nullable(),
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
                ).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`,
            )
            .required("Field anggaran disetujui wajib diisi"),
        upload_file: yup.string().nullable(),
    });

    const yupSync = createYupSync(schema);

    const dateFormatList = ["DD/MM/YYYY", "DD/MM/YY"];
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
            <Main
                title="Form Proses Assessment"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    {
                        label: "Detail Proposal",
                        href: `${Route.Proposals}/${proposal.id}`,
                    },
                    { label: "Form Proses Assessment", href: null },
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
                                        assessment.stage_percentage?.split(","),
                                    approved_budget: assessment.approved_budget,
                                    upload_file: null,
                                }}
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
                                    <Col span={12} className="gutter-row">
                                        <Form.Item
                                            rules={[yupSync]}
                                            name="handover_type"
                                            label="Tipe Penyerahan"
                                        >
                                            <Select
                                                placeholder="PIlih tipe penyerahan"
                                                options={assessmentTypeOption}
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col span={12} className="gutter-row">
                                        {/* <Form.Item
                                            rules={[yupSync]}
                                            name="handover_method"
                                            label="Metode Serah Terima"
                                        >
                                            <Select
                                                placeholder="PIlih metode serah terima"
                                                options={handover_methods}
                                            />
                                        </Form.Item> */}
                                    </Col>
                                    <Col span={12} className="gutter-row">
                                        <Form.Item
                                            rules={[yupSync]}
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
                                    <Row>
                                        <Col span={24}>
                                            <Title level={5}>
                                                Prosentase Tahapan
                                            </Title>
                                            <Form.Item
                                                rules={[yupSync]}
                                                name="stage_percentage"
                                            >
                                                <PercentageCheckbox
                                                    onlyChecked
                                                />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                )}

                                <Row style={{ marginTop: "2rem" }}>
                                    <Col span={24}>
                                        <Form.Item
                                            rules={[yupSync]}
                                            name="upload_file"
                                            label="File Assessment"
                                        >
                                            <UploadTemplateInput
                                                accept={docFileType}
                                                module="assessments"
                                                placeholder="Upload File Assessment"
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

export default EditAssessmentDetail;
