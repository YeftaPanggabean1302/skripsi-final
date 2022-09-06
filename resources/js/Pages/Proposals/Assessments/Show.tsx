import { Main } from "@/Layouts/Main";
import React, { useState } from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    Button,
    Card,
    Checkbox,
    Col,
    DatePicker,
    Form,
    Input,
    InputNumber,
    InputRef,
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
import { TApprovalAssessment } from "@/Modules/Proposals/Entity/Assessment";
import { CheckboxProps } from "antd/es/checkbox";

const schema: yup.SchemaOf<TApprovalAssessment> = yup.object().shape({
    upload_file: yup.string(),
    approve: yup.string().required("Field Keputusan wajib diisi"),
});

type TPropsAssessment = {
    // Types
};

const ProcessAssessmentDetail = (props: TPropsAssessment) => {
    const {} = props;
    const dateFormatList = ["DD/MM/YYYY", "DD/MM/YY"];
    const { isLoading, setIsLoading } = useLoading();
    const [prosentase, setProsentase] = useState("");
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
    } = useForm<TApprovalAssessment>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {},
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            // TODO: Replace dummy api
            "https://dummy/",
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
        // TODO: Replace dummy api
        Inertia.replace("https://dummy/");
    };

    return (
        <>
            <Main
                title="Detail Assessment Proposal"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    {
                        // TODO: Replace dummy title
                        label: "Proposal Title",
                        // TODO: Replace dummy proposal detail url
                        href: `${Route.Proposals}/${1}`,
                    },
                    { label: "Assessment", href: null },
                ]}
            >
                <Card
                    title="Form Assessment"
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
                                <Col span={16}>
                                    <Title level={4}>
                                        PT. Makmur Sejahtera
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
                                        Proses Assessment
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
                                        Peningkatan Kesehatan
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row style={{ marginTop: "0.5rem" }}>
                                <Col span={3}>
                                    <Typography.Text type="secondary">
                                        Tema Proposal
                                    </Typography.Text>
                                </Col>
                                <Col span={21}>
                                    <Typography.Text>
                                        Peningkatan Kesehatan
                                    </Typography.Text>
                                </Col>
                            </Row>
                            <Row style={{ marginTop: "0.5rem" }}>
                                <Col span={3}>
                                    <Typography.Text type="secondary">
                                        Alamat
                                    </Typography.Text>
                                </Col>
                                <Col span={21}>
                                    <Typography.Text>
                                        Jl. Semeru 27 Bojong Gede, Jakarta Timur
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
                                <Row style={{ marginTop: "0.5rem" }}>
                                    <Col span={12}>
                                        <Typography.Text
                                            type="secondary"
                                            style={{
                                                fontSize: "12px",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            Tanggal Assessment
                                        </Typography.Text>
                                        <div>Termin</div>
                                    </Col>
                                    <Col span={12}>
                                        <Typography.Text
                                            type="secondary"
                                            style={{
                                                fontSize: "12px",
                                                marginBottom: "0.5rem",
                                            }}
                                        >
                                            Metode Serah Terima
                                        </Typography.Text>
                                        <div>Dengan Termin</div>
                                    </Col>
                                </Row>
                                <Row style={{ marginTop: "1.5rem" }}>
                                    <Col span={24}>
                                        <Title level={5}>
                                            Prosentase Tahapan
                                        </Title>
                                        {[30, 10, 5].map((procentase) => (
                                            <div style={{ marginTop: "16px" }}>
                                                <span
                                                    style={{
                                                        width: "25px",
                                                        display: "inline-block",
                                                    }}
                                                >
                                                    {procentase}
                                                </span>
                                                %
                                            </div>
                                        ))}
                                    </Col>
                                </Row>
                                <Row
                                    style={{
                                        marginTop: "1.5rem",
                                        backgroundColor: "#F5F6FF",
                                        padding: "1.5rem",
                                    }}
                                >
                                    <Col span={5}>
                                        <Typography.Text
                                            style={{
                                                marginBottom: "5px",
                                                lineHeight: "32px",
                                            }}
                                        >
                                            Kesimpulan Assessment :
                                        </Typography.Text>
                                    </Col>
                                    <Col span={5}>
                                        <ControlledSelectInput
                                            name="approve"
                                            label=""
                                            control={control}
                                            placeholder="Pilih Keputusan Assessment"
                                            options={[]}
                                            disabled={isLoading}
                                            defaultActiveFirstOption={false}
                                            onSelect={(e) => null}
                                        />
                                    </Col>
                                    <Col
                                        offset={2}
                                        span={12}
                                        style={{ display: "flex" }}
                                    >
                                        {/* is reject */}
                                        {true && (
                                            <>
                                                <Typography.Text
                                                    style={{
                                                        lineHeight: "32px",
                                                        marginRight: "12px",
                                                        whiteSpace: "nowrap",
                                                    }}
                                                >
                                                    Tambah File Penolakan
                                                </Typography.Text>
                                                <ControlledFileInput
                                                    placeholder="Upload"
                                                    label=""
                                                    control={control}
                                                    name="upload_file"
                                                    labelCol={{ xs: 24 }}
                                                    module="fsas"
                                                />
                                            </>
                                        )}
                                    </Col>
                                    {/* is feedback */}
                                    {true && (
                                        <>
                                            <Col span={5}>
                                                <Typography.Text
                                                    style={{
                                                        marginBottom: "5px",
                                                        lineHeight: "32px",
                                                    }}
                                                >
                                                    Feedback Assessment :
                                                </Typography.Text>
                                            </Col>
                                            <Col span={19}>
                                                <Input.TextArea />
                                            </Col>
                                        </>
                                    )}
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

export default ProcessAssessmentDetail;
