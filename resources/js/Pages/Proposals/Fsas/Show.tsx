import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Button, Card, Col, Form, Row, Space, Tag, Typography } from "antd";
import Title from "antd/lib/typography/Title";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import {
    TApprovalFSA,
    TDataProposalDetail,
    TDataFSA,
    TUploadFinalFSA,
    EProposalStatus,
} from "@/Modules/Proposals";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataUser } from "@/Modules/User";
import FileInfo from "@/Components/Text/FileInfo";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { pdfFileType, useLoading } from "@/Modules/Common";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";

const schemaApproval: yup.SchemaOf<TApprovalFSA> = yup.object().shape({
    approve: yup.string().required("Field Keputusan wajib diisi"),
    is_generate: yup.boolean(),
    rejected_number: yup.string().when("is_generate", {
        is: 1,
        then: yup.string().required(),
    }),
});

const schemaUploadFinal: yup.SchemaOf<TUploadFinalFSA> = yup.object().shape({
    upload_file: yup.string().required("Field upload final wajib diisi"),
});

type TPropsFsa = {
    download_template_fsa: string;
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
    fsa: TDataFSA;
    approval_state_options: SelectOption[];
    user: {
        info: TDataUser;
    };
};

const AprrovalFsaDetail = (props: TPropsFsa) => {
    const { permissions } = props.user.info.role;
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { proposal, fsa, approval_state_options } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [isApprove, setIsApprove] = React.useState(true);

    const { handleSubmit, control, setError, setValue, watch } = useForm<
        TApprovalFSA | TUploadFinalFSA
    >({
        mode: "onChange",
        resolver:
            !proposal.is_rejected &&
            fsa.data.status === EProposalStatus.UploadFinal
                ? yupResolver(schemaUploadFinal)
                : yupResolver(schemaApproval),
    });

    const onSubmitApproval = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.ApprovalFsaPropsal}/${fsa.data.id}`,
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
            `${Route.Proposals}/${proposal.id}${EndpointRoute.FinalUploadFsaProposal}/${fsa.data.id}`,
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
            setValue("upload_file", "Di");
        }
    };

    return (
        <>
            <Main title="Detail Form Screaning Awal (FSA)">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        {
                            label: "Detail Form Screaning Awal (FSA)",
                            href: null,
                        },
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
                            (!proposal.is_rejected &&
                                fsa.data.status ===
                                    EProposalStatus.Approval && (
                                    <Row
                                        justify="end"
                                        style={{ padding: "0.5rem 1.5rem" }}
                                    >
                                        <Space>
                                            <Button
                                                type="ghost"
                                                onClick={handleCancel}
                                            >
                                                Kembali
                                            </Button>
                                            {checkPermission(
                                                permissions,
                                                Permission.keputusanFsa,
                                            ) && (
                                                <Button
                                                    type="primary"
                                                    htmlType="button"
                                                    loading={isLoading}
                                                    onClick={onSubmitApproval}
                                                >
                                                    Kirim
                                                </Button>
                                            )}
                                        </Space>
                                    </Row>
                                )) ||
                                (!proposal.is_rejected &&
                                    fsa.data.status ===
                                        EProposalStatus.UploadFinal && (
                                        <Row
                                            justify="end"
                                            style={{ padding: "0.5rem 1.5rem" }}
                                        >
                                            <Space>
                                                <Button
                                                    type="ghost"
                                                    onClick={handleCancel}
                                                >
                                                    Kembali
                                                </Button>
                                                {checkPermission(
                                                    permissions,
                                                    Permission.uploadFsaFinal,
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
                                                )}
                                            </Space>
                                        </Row>
                                    )),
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
                                                    proposal.status_fsa ||
                                                        "Proses"
                                                ]
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {proposal.is_rejected
                                                ? `Ditolak`
                                                : `${
                                                      proposal.status_fsa ||
                                                      "Proses"
                                                  } ${proposal.phase}`}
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
                                            {fsa.data.condition}
                                        </Col>
                                    </Row>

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
                                                        FSA Tidak Dilanjutkan
                                                    </Typography.Text>
                                                    <a
                                                        href={
                                                            fsa.data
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
                                                </Space>
                                            </Col>
                                        </Row>
                                    )}
                                    {!proposal.is_rejected &&
                                        fsa.data.status ===
                                            EProposalStatus.Approval &&
                                        checkPermission(
                                            permissions,
                                            Permission.keputusanFsa,
                                        ) && (
                                            <Row
                                                style={{
                                                    marginTop: "1.5rem",
                                                    backgroundColor: "#F5F6FF",
                                                    padding: "1.5rem 1.5rem 0",
                                                }}
                                            >
                                                <Col
                                                    span={12}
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
                                                                Kesimpulan FSA
                                                            </Typography.Text>
                                                            <ControlledSelectInput
                                                                name="approve"
                                                                label=""
                                                                control={
                                                                    control
                                                                }
                                                                placeholder="Pilih Keputusan FSA"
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
                                                                        label="Generate Surat Penolakan"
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

                                    {!proposal.is_rejected &&
                                        fsa.data.status ===
                                            EProposalStatus.UploadFinal &&
                                        checkPermission(
                                            permissions,
                                            Permission.uploadFsaFinal,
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
                                                                marginBottom:
                                                                    "5px",
                                                            }}
                                                        >
                                                            FSA Final Upload
                                                        </Typography.Text>
                                                        <ControlledFileInput
                                                            accept={pdfFileType}
                                                            placeholder="Upload"
                                                            label=""
                                                            control={control}
                                                            name="upload_file"
                                                            labelCol={{
                                                                xs: 24,
                                                            }}
                                                            module="fsas"
                                                        />
                                                    </Col>
                                                </Col>
                                            </Row>
                                        )}
                                    {fsa.data.status ===
                                        EProposalStatus.Approval && (
                                        <Row style={{ marginTop: "3rem" }}>
                                            <Col span={24}>
                                                <FileInfo
                                                    label="Link File FSA"
                                                    title={
                                                        fsa.data.attachments[0]
                                                            ?.upload_file
                                                    }
                                                    link={
                                                        fsa.data.attachments[0]
                                                            ?.upload_file_url
                                                    }
                                                />
                                            </Col>
                                        </Row>
                                    )}
                                    {fsa.data.status ===
                                        EProposalStatus.Rejected && (
                                        <div style={{ marginTop: "3rem" }}>
                                            <FileInfo
                                                label="Link File FSA"
                                                title={
                                                    fsa.data.approvals[0]
                                                        ?.attachment
                                                        ?.upload_file
                                                }
                                                link={
                                                    fsa.data.attachments[0]
                                                        ?.upload_file_url
                                                }
                                            />
                                        </div>
                                    )}
                                </Form>
                            </Col>
                        </Row>
                    </Card>
                </MainContent>
            </Main>
        </>
    );
};

export default AprrovalFsaDetail;
