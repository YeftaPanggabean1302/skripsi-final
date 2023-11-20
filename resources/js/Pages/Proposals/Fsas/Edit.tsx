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
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import {
    EProposalPhaseType,
    TDataFSA,
    TDataProposalDetail,
    TFormFsa,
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
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";
import DownloadIcon from "@/Components/Icon/DownloadIcon";
import BorderedContainer from "@/Components/Container/BorderedContainer";

const schemaDraft: yup.SchemaOf<TFormFsa> = yup.object().shape({
    condition: yup.string().required("Field tahapan wajib diisi"),
    upload_file: yup
        .string()
        .required("Field file final proses FSA wajib diisi"),
    approve: yup.string().required("Field Persetujuan FSA wajib diisi"),
    rejected_number: yup.string().when("with_rejected_document", {
        is: 1,
        then: yup.string().required("Field Nomor Surat Penolakan wajib diisi"),
    }),
    with_rejected_document: yup.boolean(),
});

const schemaDone: yup.SchemaOf<{
    upload_file: string;
}> = yup.object().shape({
    upload_file: yup
        .string()
        .required("Field file final proses FSA wajib diisi"),
});

type TPropsFsa = {
    download_template_fsa: string;
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
    user: {
        info: TDataUser;
    };
    fsa: TDataFSA;
};

const Edit = (props: TPropsFsa) => {
    const { permissions } = props.user.info.role;
    const { download_template_fsa, proposal, conditions, fsa } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const isHasPermissionProcess = checkPermission(
        permissions,
        Permission.prosesFsa,
    );

    const { handleSubmit, control, setError } = useForm<TFormFsa>({
        mode: "onChange",
        resolver: yupResolver(proposal.is_draft ? schemaDraft : schemaDone),
        defaultValues: {},
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.put(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.UpdateFsaProposal}/${fsa.data.id}`,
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
            <Main title="Edit Screening Awal (FSA)">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${proposal.id}`,
                        },
                        {
                            label: "Edit Screening Awal (FSA)",
                            href: null,
                        },
                    ]}
                >
                    <BorderedContainer
                        title="Edit Screening Awal (FSA)"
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
                                        <Button
                                            type="primary"
                                            htmlType="button"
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
                                                    proposal.status_fsa ||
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
                                {/*1. add aditional status on mobile resolution*/}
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
                                                    proposal.status_fsa ||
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
                                    style={{ width: "100%" }}
                                    disabled={
                                        !isHasPermissionProcess || isLoading
                                    }
                                    onFinish={onSubmit}
                                    layout="vertical"
                                >
                                    <Row style={{ marginTop: "2rem" }}>
                                        {/*2. add another breakpoint*/}
                                        {!proposal.is_draft ? (
                                            <>
                                                <Col span={7} lg={3}>
                                                    <Typography.Text type="secondary">
                                                        Tahapan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={15} lg={21}>
                                                    <Typography.Text>
                                                        {fsa.data.condition}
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
                                                        Final File FSA
                                                    </Title>
                                                </Col>
                                                <Col
                                                    span={24}
                                                    md={16}
                                                    lg={{ span: "auto" }}
                                                >
                                                    <ControlledFileInput
                                                        accept={pdfFileType}
                                                        placeholder="Upload File"
                                                        label=""
                                                        control={control}
                                                        name="upload_file"
                                                        labelCol={{
                                                            xs: 24,
                                                        }}
                                                        module="proposal-fsa"
                                                        prefix="final"
                                                        uploadProps={{
                                                            className:
                                                                "upload-file-responsive",
                                                        }}
                                                        {...(fsa.data
                                                            .attachments
                                                            .length > 0
                                                            ? {
                                                                  defaultFileList:
                                                                      [
                                                                          {
                                                                              uid: fsa.data.id.toFixed(),
                                                                              name: fsa
                                                                                  .data
                                                                                  .attachments[0]
                                                                                  .upload_file,
                                                                          },
                                                                      ],
                                                              }
                                                            : {})}
                                                    />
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
                                                            download_template_fsa
                                                        }
                                                    >
                                                        Download Template FSA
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
