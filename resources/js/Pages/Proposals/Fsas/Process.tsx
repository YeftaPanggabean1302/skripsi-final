import { Main } from "@/Layouts/Main";
import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import Container from "@/Components/Form/Components/Container";
import {
    Button,
    Card,
    Col,
    DatePicker,
    Form,
    Row,
    Tag,
    Typography,
} from "antd";
import Title from "antd/lib/typography/Title";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { TDataFormProposal } from "@/Modules/Proposals";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import moment from "moment";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";

// const schema: yup.SchemaOf<TDataFormProposal> = yup.object().shape({
//    step: yup.string()
// });

const stepsOptions = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

const ProcessFsaDetail = (props) => {
    const dateFormatList = ["DD/MM/YYYY", "DD/MM/YY"];

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TDataFormProposal>({
        mode: "onChange",
        //    resolver: yupResolver(schema),
    });

    return (
        <>
            <Main
                title="Detail Proposal"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    { label: "Kerjasama Vaksin Jimpitan d DIY", href: null },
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
                >
                    <Row style={{ minHeight: "38rem" }}>
                        <Col span={16} style={{ padding: "2rem" }}>
                            <Row>
                                <Col span={18}>
                                    <Title level={4}>
                                        PT. Makmur Sejahtera
                                    </Title>
                                </Col>
                                <Col span={6}>
                                    <Typography.Text type="secondary">
                                        Status :
                                    </Typography.Text>
                                    <Tag
                                        color={`purple`}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        Proses FSA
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
                            <Form
                                labelCol={{ span: 3 }}
                                labelAlign="left"
                                colon={false}
                                style={{ width: "100%" }}
                                // onFinish={onSubmit}
                                layout="vertical"
                            >
                                <Row style={{ marginTop: "2rem" }}>
                                    <Col span={8} className="gutter-row">
                                        <ControlledSelectInput
                                            name="stakeholderDepartment"
                                            label="Tahapan"
                                            control={control}
                                            placeholder="Tahapan"
                                            options={stepsOptions}
                                            // disabled={isLoading}
                                            // onSearch={handleLocationOptions}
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
                                            placeholder="File"
                                            label=""
                                            control={control}
                                            name="title"
                                            labelCol={{ xs: 24 }}
                                            module=""
                                        />
                                    </Col>
                                    <Col span={12} style={{ textAlign: "end" }}>
                                        <Button type="primary" ghost>
                                            Download Template FSA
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
