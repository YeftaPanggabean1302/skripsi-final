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
import moment from "moment";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { docFileType, pdfFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataUser } from "@/Modules/User";
import { DownloadOutlined } from "@ant-design/icons";
import { toCapitalCase } from "@/Utils/string";
import FileInfo from "@/Components/Text/FileInfo";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const schemaApproval: yup.SchemaOf<TApprovalSurvey> = yup.object().shape({
    upload_file: yup.string(),
    approve: yup.string().required("Field Keputusan wajib diisi"),
});

const schemaUploadFinal: yup.SchemaOf<TUploadFinalSurvey> = yup.object().shape({
    upload_file: yup.string(),
});

type TPropsSurvey = {
    download_template_fsa: string;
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
    const dateFormatList = ["DD/MM/YYYY", "DD/MM/YY"];
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isApprove, setIsApprove] = React.useState(true);

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        setValue,
    } = useForm<TApprovalSurvey>({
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
            <Main
                title="Detail Survey"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    {
                        label: "Detail Proposal",
                        href: `${Route.Proposals}/${proposal.id}`,
                    },
                    { label: "Detail Survey", href: null },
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
                        !proposal.is_rejected &&
                            survey.data.status === EProposalStatus.Approval && (
                                <Row
                                    justify="end"
                                    style={{ padding: "0.5rem 1.5rem" }}
                                >
                                    <Space>
                                        <Button
                                            type="ghost"
                                            onClick={handleCancel}
                                        >
                                            Simpan
                                        </Button>
                                        <Button
                                            type="primary"
                                            htmlType="button"
                                            disabled={!isValid}
                                            loading={isLoading}
                                            onClick={onSubmitApproval}
                                        >
                                            Kirim
                                        </Button>
                                    </Space>
                                </Row>
                            ),
                        !proposal.is_rejected &&
                            survey.data.status ===
                                EProposalStatus.UploadFinal &&
                            checkPermission(
                                permissions,
                                Permission.uploadSurveyLapanganFinal,
                            ) && (
                                <Row
                                    justify="end"
                                    style={{ padding: "0.5rem 1.5rem" }}
                                >
                                    <Space>
                                        <Button
                                            type="ghost"
                                            onClick={handleCancel}
                                        >
                                            Simpan
                                        </Button>
                                        <Button
                                            type="primary"
                                            htmlType="button"
                                            disabled={!isValid}
                                            loading={isLoading}
                                            onClick={onSubmitFinalUpload}
                                        >
                                            Kirim
                                        </Button>
                                    </Space>
                                </Row>
                            ),
                    ]}
                >
                    <Row style={{ minHeight: "38rem" }}>
                        <Col span={16} style={{ padding: "2rem" }}>
                            <Row>
                                <Col span={16}>
                                    <Title level={4}>{proposal.title}</Title>
                                </Col>
                                <Col span={8}>
                                    <Typography.Text type="secondary">
                                        Status :
                                    </Typography.Text>
                                    <Tag
                                        color={
                                            survey.data.status ===
                                            EProposalStatus.Rejected
                                                ? `red`
                                                : `blue`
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
                                style={{ width: "100%" }}
                                layout="vertical"
                            >
                                <Row style={{ marginTop: "2rem" }}>
                                    <Col
                                        span={24}
                                        style={{ marginBottom: "0.5rem" }}
                                    >
                                        <b>Tahapan</b>
                                    </Col>
                                    <Col span={24}>{survey.data.condition}</Col>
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
                                                        Kesimpulan FSA
                                                    </Typography.Text>
                                                    <ControlledSelectInput
                                                        name="approve"
                                                        label=""
                                                        control={control}
                                                        placeholder="Pilih Keputusan Survey"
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
                                                    {!isApprove && (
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
                                                                    docFileType
                                                                }
                                                                placeholder="Upload"
                                                                label=""
                                                                control={
                                                                    control
                                                                }
                                                                name="upload_file"
                                                                labelCol={{
                                                                    xs: 24,
                                                                }}
                                                                module="fsas"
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
                                                    Survey Tidak Dilanjutkan
                                                </Typography.Text>
                                                <a
                                                    href={
                                                        survey.data.approvals[
                                                            survey.data
                                                                .approvals
                                                                .length - 1
                                                        ]?.attachment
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
                                                        Survey Final Upload
                                                    </Typography.Text>
                                                    <ControlledFileInput
                                                        accept={pdfFileType}
                                                        placeholder="Upload"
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

                                {survey.data.status ===
                                    EProposalStatus.Approval && (
                                    <Row style={{ marginTop: "3rem" }}>
                                        <Col span={24}>
                                            {survey.data.attachments.map(
                                                (dt, i) => (
                                                    <FileInfo
                                                        label="Link File Survey"
                                                        title={dt.upload_file}
                                                        link={
                                                            dt.upload_file_url
                                                        }
                                                    />
                                                ),
                                            )}
                                        </Col>
                                    </Row>
                                )}

                                {survey.data.status ===
                                    EProposalStatus.Rejected && (
                                    <div style={{ marginTop: "3rem" }}>
                                        <FileInfo
                                            title={
                                                survey.data.approvals[
                                                    survey.data.approvals
                                                        .length - 1
                                                ].attachment.upload_file
                                            }
                                        />
                                    </div>
                                )}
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
                                Tanggal Pre Screening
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

export default ApprovalSurveyDetail;
