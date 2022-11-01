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
import { TDataProposalDetail, TFormFsa } from "@/Modules/Proposals";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import moment from "moment";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { docFileType, useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataUser } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const schema: yup.SchemaOf<TFormFsa> = yup.object().shape({
    condition: yup.string().required("Field tahapan wajib diisi"),
    upload_file: yup.string().required("Field file FSA wajib diisi"),
});

type TPropsFsa = {
    download_template_fsa: string;
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
    user: {
        info: TDataUser;
    };
};

const ProcessFsaDetail = (props: TPropsFsa) => {
    const { permissions } = props.user.info.role;
    const { download_template_fsa, proposal, conditions } = props;
    const dateFormatList = ["DD/MM/YYYY", "DD/MM/YY"];
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const isHasPermissionProcess = checkPermission(
        permissions,
        Permission.prosesFsa,
    );

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
    } = useForm<TFormFsa>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {},
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.ProcessFsaProposal}`,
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
            <Main
                title="Form Screening Awal (FSA)"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    {
                        label: "Detail Proposal",
                        href: `${Route.Proposals}/${proposal.id}`,
                    },
                    { label: "Form Screening Awal (FSA)", href: null },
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
                                {isHasPermissionProcess && (
                                    <Button
                                        type="primary"
                                        htmlType="button"
                                        disabled={!isValid}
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
                    <Row style={{ minHeight: "38rem" }}>
                        <Col span={24} style={{ padding: "2rem" }}>
                            <Row>
                                <Col span={16}>
                                    <Title level={4}>
                                        {proposal.beneficiary_company_name}
                                    </Title>
                                </Col>
                                <Col span={8}>
                                    <Typography.Text type="secondary">
                                        Status :
                                    </Typography.Text>
                                    <Tag
                                        color={`purple`}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {proposal.is_rejected
                                            ? `Ditolak`
                                            : `${
                                                  proposal.status_fsa ||
                                                  "Proses"
                                              } ${proposal.phase}`}
                                    </Tag>
                                    {/* TODO: potentially removed */}
                                    {/* {proposal.is_rejected !== null && (
                                        <Tag
                                            color={
                                                proposal.is_rejected
                                                    ? "green"
                                                    : "red"
                                            }
                                            style={{ marginLeft: "0.75rem" }}
                                        >
                                            {proposal.is_rejected
                                                ? "FSA Approve"
                                                : "Reject Proposal"}
                                        </Tag>
                                    )} */}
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
                                disabled={!isHasPermissionProcess}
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
                                            File FSA
                                        </Title>
                                        <ControlledFileInput
                                            accept={docFileType}
                                            placeholder="File"
                                            label=""
                                            control={control}
                                            name="upload_file"
                                            labelCol={{ xs: 24 }}
                                            module="fsas"
                                        />
                                    </Col>
                                    <Col span={12} style={{ textAlign: "end" }}>
                                        <Button
                                            type="primary"
                                            target="_blank"
                                            className="btn-success"
                                            href={download_template_fsa}
                                        >
                                            Download Template FSA
                                        </Button>
                                    </Col>
                                </Row>
                            </Form>
                        </Col>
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
                        </Col> */}
                    </Row>
                </Card>
            </Main>
        </>
    );
};

export default ProcessFsaDetail;
