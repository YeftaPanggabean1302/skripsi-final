/* eslint-disable @typescript-eslint/naming-convention */
import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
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
import { TFormAssessmentWithApproval } from "@/Modules/Proposals/Entity/Assessment";
import { TDataProposalDetail } from "@/Modules/Proposals";
import { checkPermission, toCurrency } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { TDataUser } from "@/Modules/User";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import BorderedContainer from "@/Components/Container/BorderedContainer";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import DownloadIcon from "@/Components/Icon/DownloadIcon";
import { TDataAssessment } from "../../../Modules/Proposals/Entity/Assessment";

type TPropsAssessment = {
    download_template_assessment: string;
    proposal: TDataProposalDetail;
    handover_types: SelectOption[];
    user: {
        info: TDataUser;
    };
    assessment: TDataAssessment;
};

const Edit = (props: TPropsAssessment) => {
    const { download_template_assessment, proposal, user, assessment } = props;

    const schemaDone: yup.SchemaOf<{
        upload_file: string;
    }> = yup.object().shape({
        upload_file: yup.string().required("Field file assessment wajib diisi"),
    });

    const { permissions } = user.info.role;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const isHasPermissionProcess = checkPermission(
        permissions,
        Permission.prosesAssessment,
    );

    const { handleSubmit, control, setError } =
        useForm<TFormAssessmentWithApproval>({
            mode: "onChange",
            resolver: yupResolver(schemaDone),
            defaultValues: {},
        });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.put(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.UpdateAssessmentProposal}/${assessment.id}`,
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

    return (
        <>
            <Main title="Edit Assessment">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        { label: "Edit Assessment", href: null },
                    ]}
                >
                    <BorderedContainer
                        title="Edit Assessment"
                        footerActions={[
                            <Row
                                justify="end"
                                style={{ padding: "0.5rem 1.5rem" }}
                            >
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Kembali
                                    </Button>
                                    {isHasPermissionProcess && (
                                        <>
                                            <Button
                                                type="primary"
                                                htmlType="button"
                                                loading={isLoading}
                                                onClick={onSubmit}
                                            >
                                                Update Final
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
                                            style={{
                                                marginLeft: "0.75rem",
                                            }}
                                        >
                                            {proposal.phase}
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
                                            {proposal.phase}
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
                                            <Title level={5}>Penyerahan</Title>
                                        </Col>
                                    </Row>
                                    <Row
                                        style={{ marginTop: "0.5rem" }}
                                        gutter={24}
                                    >
                                        <Col span={7} lg={3}>
                                            <Typography.Text type="secondary">
                                                Tipe Penyerahan
                                            </Typography.Text>
                                        </Col>
                                        <Col span={15} lg={21}>
                                            <Typography.Text>
                                                {assessment.handover_type}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
                                    {assessment.stage_percentage && (
                                        <Row
                                            style={{ marginTop: "0.5rem" }}
                                            gutter={24}
                                        >
                                            <Col span={7} lg={3}>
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
                                    <Row
                                        style={{ marginTop: "0.5rem" }}
                                        gutter={24}
                                    >
                                        <Col span={7} lg={3}>
                                            <Typography.Text type="secondary">
                                                Anggaran Disetujui
                                            </Typography.Text>
                                        </Col>
                                        <Col
                                            span={15}
                                            lg={21}
                                            style={{
                                                marginTop: "0.5rem",
                                            }}
                                        >
                                            <Typography.Text>
                                                {toCurrency(
                                                    assessment.approved_budget,
                                                )}
                                            </Typography.Text>
                                        </Col>
                                    </Row>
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
                                                        Final File Assessment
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
                                                        {...(assessment
                                                            .attachments[0]
                                                            ? {
                                                                  defaultFileList:
                                                                      [
                                                                          {
                                                                              uid: assessment.id.toFixed(),
                                                                              status: "done",
                                                                              name: assessment
                                                                                  .attachments[0]
                                                                                  .upload_file,
                                                                              url: assessment
                                                                                  .attachments[0]
                                                                                  .upload_file_url,
                                                                              preview:
                                                                                  assessment
                                                                                      .attachments[0]
                                                                                      .upload_file_url,
                                                                          },
                                                                      ],
                                                              }
                                                            : {})}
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
                                </Form>
                            </Col>
                        </Row>
                    </BorderedContainer>
                </MainContent>
            </Main>
        </>
    );
};

export default Edit;
