import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Button, Card, Col, Form, Row, Space, Tag, Typography } from "antd";
import Title from "antd/lib/typography/Title";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { TDataProposalDetail, TFormSurvey } from "@/Modules/Proposals";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { docFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import { EApprovalState } from "@/Modules/Approvals";
import { toCapitalCase } from "@/Utils/string";
import { TDataUser } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import DownloadIcon from "@/Components/Icon/DownloadIcon";

const schema: yup.SchemaOf<TFormSurvey> = yup.object().shape({
    condition: yup.string().required("Field tahapan wajib diisi"),
    upload_file: yup.string().required("Field file FSA wajib diisi"),
});

type TPropsSurvey = {
    download_template_survey: string;
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
    user: {
        info: TDataUser;
    };
};

const ProcessSurveyDetail = (props: TPropsSurvey) => {
    const { permissions } = props.user.info.role;
    const { download_template_survey, proposal, conditions } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const isHasPermissionProcess = checkPermission(
        permissions,
        Permission.prosesSurveyLapangan,
    );

    const { handleSubmit, control, setError } = useForm<TFormSurvey>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.ProcessSurveyProposal}`,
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

    return (
        <>
            <Main title="Detail Proposal">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        { label: "Survey Lapangan", href: null },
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
                            <Row
                                justify="end"
                                style={{ padding: "0.5rem 1.5rem" }}
                            >
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Kembali
                                    </Button>
                                    {isHasPermissionProcess && (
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
                        <Row>
                            <Col span={24} style={{ padding: "2rem" }}>
                                <Row justify="space-between">
                                    <Col>
                                        <Title level={4}>
                                            {proposal.beneficiary_company_name}
                                        </Title>
                                    </Col>
                                    <Col>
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
                                                ? EApprovalState.Rejected
                                                : `${
                                                      proposal.status_survey ||
                                                      "Proses"
                                                  } ${toCapitalCase(
                                                      proposal.phase,
                                                  )}`}
                                        </Tag>
                                    </Col>
                                </Row>
                                <Row style={{ marginTop: "0.875rem" }}>
                                    <Col span={3}>
                                        <Typography.Text type="secondary">
                                            Sektor
                                        </Typography.Text>
                                    </Col>
                                    <Col span={21}>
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
                                        <Col span={8} className="gutter-row">
                                            <ControlledSelectInput
                                                name="condition"
                                                label="Tahapan"
                                                control={control}
                                                placeholder="Tahapan"
                                                options={conditions}
                                            />
                                        </Col>
                                    </Row>
                                    <Row style={{ marginTop: "3.75rem" }}>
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
                                                File Survey
                                            </Title>
                                            <ControlledFileInput
                                                accept={docFileType}
                                                placeholder="File"
                                                label=""
                                                control={control}
                                                name="upload_file"
                                                labelCol={{ xs: 24 }}
                                                module="surveys"
                                            />
                                        </Col>
                                        <Col
                                            span={12}
                                            style={{ textAlign: "end" }}
                                        >
                                            <Button
                                                target="_blank"
                                                icon={
                                                    <DownloadIcon
                                                        style={{
                                                            verticalAlign:
                                                                "text-bottom",
                                                            marginRight: "4px",
                                                        }}
                                                    />
                                                }
                                                style={{
                                                    color: "#007AA9",
                                                    borderColor: "#007AA9",
                                                }}
                                                href={download_template_survey}
                                            >
                                                Download Template Survey
                                            </Button>
                                        </Col>
                                    </Row>
                                </Form>
                            </Col>
                        </Row>
                    </Card>
                </MainContent>
            </Main>
        </>
    );
};

export default ProcessSurveyDetail;
