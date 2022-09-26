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
import { useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import {
    EAssessmentType,
    TDataAssessmentDetail,
    TFormAssessment,
} from "@/Modules/Proposals/Entity/Assessment";
import { TDataProposalDetail } from "@/Modules/Proposals";
import ControlledPercentageCheckbox from "@/Components/Form/ControlledInputs/ControlledPercentageCheckbox";
import { EApprovalState } from "@/Modules/Approvals";

const schema: yup.SchemaOf<TFormAssessment> = yup.object().shape({
    handover_type: yup.string().required("Field tipe penyerahan wajib diisi"),
    handover_method: yup
        .string()
        .required("Field metode serah terima wajib diisi"),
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
                test: (arr) => arr.reduce((a, c) => a + Number(c), 0) === 100,
            }),
    }),
    upload_file: yup.string().required("Field file assessment wajib diisi"),
});

type TPropsAssessment = {
    download_template_assessment: string;
    proposal: TDataProposalDetail;
    handover_types: SelectOption[];
    assessment: TDataAssessmentDetail;
    handover_methods: SelectOption[];
};

const EditAssessmentDetail = (props: TPropsAssessment) => {
    const {
        download_template_assessment,
        proposal,
        handover_types,
        handover_methods,
        assessment,
    } = props;
    const dateFormatList = ["DD/MM/YYYY", "DD/MM/YY"];
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isDraftLoading, setIsDraftLoading] = React.useState(false);

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        watch,
    } = useForm<TFormAssessment>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            handover_method: assessment.handover_method,
            handover_type: assessment.handover_type,
            stage_percentage: assessment.stage_percentage?.split(","),
            upload_file:
                assessment.attachments[assessment.attachments.length - 1]
                    .upload_file,
        },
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
        Inertia.put(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.UpdateAssessmentProposal}/${assessment.id}`,
            payload,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    const onSubmitDraft = handleSubmit((data) => {
        const payload = {
            ...data,
            stage_percentage:
                data.handover_type === EAssessmentType.Lumpsum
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
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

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
                                <Button
                                    type="default"
                                    htmlType="button"
                                    disabled={!isValid}
                                    loading={isDraftLoading}
                                    onClick={onSubmitDraft}
                                >
                                    Draft
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="button"
                                    disabled={!isValid}
                                    loading={isLoading}
                                    onClick={onSubmit}
                                >
                                    Kirim
                                </Button>
                            </Space>
                        </Row>,
                    ]}
                >
                    <Row style={{ minHeight: "38rem" }}>
                        <Col span={16} style={{ padding: "2rem" }}>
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
                                              } ${proposal.phase}`}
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
                                    <Col span={12} className="gutter-row">
                                        <ControlledSelectInput
                                            name="handover_type"
                                            label="Tipe Penyerahan"
                                            control={control}
                                            placeholder="PIlih tipe penyerahan"
                                            options={handover_types}
                                        />
                                    </Col>
                                    <Col span={12} className="gutter-row">
                                        <ControlledSelectInput
                                            name="handover_method"
                                            label="Metode Serah Terima"
                                            control={control}
                                            placeholder="PIlih metode serah terima"
                                            options={handover_methods}
                                        />
                                    </Col>
                                </Row>
                                {watch("handover_type") ===
                                    EAssessmentType.Termin && (
                                    <Row>
                                        <Col span={24}>
                                            <Title level={5}>
                                                Prosentase Tahapan
                                            </Title>
                                            <ControlledPercentageCheckbox
                                                label=""
                                                name="stage_percentage"
                                                control={control}
                                                onlyChecked
                                            />
                                        </Col>
                                    </Row>
                                )}
                                <Row style={{ marginTop: "2rem" }}>
                                    <Col
                                        span={12}
                                        style={{
                                            display: "inline-flex",
                                        }}
                                    >
                                        <Title
                                            level={5}
                                            style={{
                                                margin: "5px 1rem 5px 0",
                                            }}
                                        >
                                            File Assessment
                                        </Title>
                                        <ControlledFileInput
                                            accept=".docx,.doc"
                                            placeholder="Upload File Assessment"
                                            label=""
                                            control={control}
                                            name="upload_file"
                                            labelCol={{ xs: 24 }}
                                            module="assessments"
                                        />
                                    </Col>
                                    <Col span={12} style={{ textAlign: "end" }}>
                                        <Button
                                            type="primary"
                                            target="_blank"
                                            className="btn-success"
                                            href={download_template_assessment}
                                        >
                                            Unduh Template Assessment
                                        </Button>
                                    </Col>
                                </Row>
                            </Form>
                        </Col>
                        <Col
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
                        </Col>
                    </Row>
                </Card>
            </Main>
        </>
    );
};

export default EditAssessmentDetail;
