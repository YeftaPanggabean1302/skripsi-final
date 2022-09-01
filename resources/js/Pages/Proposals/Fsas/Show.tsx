import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    Button,
    Card,
    Col,
    DatePicker,
    Divider,
    Form,
    Row,
    Space,
    Tag,
    Typography,
} from "antd";
import Title from "antd/lib/typography/Title";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import {
    TApprovalFSA,
    TDataProposalDetail,
    TFormFsa,
} from "@/Modules/Proposals";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import moment from "moment";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { useLoading } from "@/Modules/Common";
import { Inertia } from "@inertiajs/inertia";
import { setServerError, useServerError } from "@/Utils/error";

const schema: yup.SchemaOf<TApprovalFSA> = yup.object().shape({
    condition: yup.string().required("Field tahapan wajib diisi"),
    upload_file: yup.string().required("Field file FSA wajib diisi"),
    is_approve: yup.string().nullable(),
});

type TPropsFsa = {
    download_template_fsa: string;
    proposal: TDataProposalDetail;
    conditions: SelectOption[];
};

const ProcessFsaDetail = (props: TPropsFsa) => {
    const { download_template_fsa, proposal, conditions } = props;
    console.log("props", props);
    const dateFormatList = ["DD/MM/YYYY", "DD/MM/YY"];
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
    } = useForm<TApprovalFSA>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.Proposals}/${proposal.id}${EndpointRoute.ProsesFsaProposal}`,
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
                title="Detail Proposal"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    {
                        label: proposal.title,
                        href: `${Route.Proposals}/${proposal.id}`,
                    },
                    { label: "Form Screaning Awal", href: null },
                ]}
            >
                <Card
                    title="Form Screening Awal (FSA)"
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
                                    Batalkan
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid}
                                    loading={isLoading}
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
                                <Col span={16}>
                                    <Title level={4}>Title Dummy</Title>
                                </Col>
                                <Col span={8}>
                                    <Typography.Text type="secondary">
                                        Status :
                                    </Typography.Text>
                                    <Tag
                                        color={`purple`}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {proposal.status}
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
                                onFinish={onSubmit}
                                layout="vertical"
                            >
                                <Row style={{ marginTop: "2rem" }}>
                                    <Col
                                        span={24}
                                        style={{ marginBottom: "0.5rem" }}
                                    >
                                        <b>Tahapan</b>
                                    </Col>
                                    <Col span={24}>Dummy Data</Col>
                                </Row>
                                <Row
                                    style={{
                                        marginTop: "3.75rem",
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
                                        <Title
                                            level={5}
                                            style={{
                                                margin: "5px 1rem 5px 0",
                                            }}
                                        >
                                            Kesimpulan FSA
                                        </Title>
                                        <ControlledSelectInput
                                            name="is_approve"
                                            label=""
                                            control={control}
                                            placeholder="Pilih Keputusan FSA"
                                            options={[]}
                                            disabled={isLoading}
                                            defaultActiveFirstOption={false}
                                        />
                                    </Col>
                                    {/* <Col span={12} style={{ textAlign: "end" }}>
                                        <Button
                                            type="primary"
                                            target="_blank"
                                            className="btn-success"
                                            href={download_template_fsa}
                                        >
                                            Download Template FSA
                                        </Button>
                                    </Col> */}
                                </Row>

                                <Row style={{ marginTop: "2rem" }}>
                                    <Col
                                        span={24}
                                        style={{ marginBottom: "1rem" }}
                                    >
                                        <b>File FSA</b>
                                    </Col>
                                    <Col span={24}>Dummy Data</Col>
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

export default ProcessFsaDetail;
