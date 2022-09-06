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
import { TFormAssessment } from "@/Modules/Proposals/Entity/Assessment";
import { CheckboxProps } from "antd/es/checkbox";

const schema: yup.SchemaOf<TFormAssessment> = yup.object().shape({
    condition: yup.string().required("Field tahapan wajib diisi"),
    upload_file: yup.string().required("Field file assessment wajib diisi"),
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
    } = useForm<TFormAssessment>({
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
                                <Row
                                    style={{ marginTop: "0.5rem" }}
                                    gutter={24}
                                >
                                    <Col span={12} className="gutter-row">
                                        <ControlledSelectInput
                                            name="condition"
                                            label="Tipe Penyerahan"
                                            control={control}
                                            placeholder="PIlih tipe penyerahan"
                                            options={[]}
                                        />
                                    </Col>
                                    <Col span={12} className="gutter-row">
                                        <ControlledSelectInput
                                            name="condition"
                                            label="Metode Serah Terima"
                                            control={control}
                                            placeholder="PIlih metode serah terima"
                                            options={[]}
                                        />
                                    </Col>
                                </Row>
                                <Row style={{ marginTop: "1.5rem" }}>
                                    <Col span={24}>
                                        <Title level={5}>
                                            Prosentase Tahapan
                                        </Title>
                                        <Form.List name="prosentase">
                                            {(
                                                fields,
                                                { add, remove },
                                                error,
                                            ) => (
                                                <>
                                                    {fields.map(
                                                        (field, index) => (
                                                            <Form.Item
                                                                required={false}
                                                                key={field.key}
                                                                style={{
                                                                    marginBottom:
                                                                        "0.5rem",
                                                                }}
                                                            >
                                                                <Form.Item
                                                                    {...field}
                                                                    noStyle
                                                                >
                                                                    <Checkbox
                                                                        defaultChecked={
                                                                            true
                                                                        }
                                                                        onChange={() =>
                                                                            remove(
                                                                                field.name,
                                                                            )
                                                                        }
                                                                    >
                                                                        {
                                                                            form.getFieldValue(
                                                                                "prosentase",
                                                                            )[
                                                                                field
                                                                                    .name
                                                                            ]
                                                                        }
                                                                        %
                                                                    </Checkbox>
                                                                </Form.Item>
                                                            </Form.Item>
                                                        ),
                                                    )}
                                                    <InputNumber
                                                        prefix={
                                                            <Checkbox
                                                                style={{
                                                                    marginRight:
                                                                        "7px",
                                                                }}
                                                                disabled
                                                            />
                                                        }
                                                        addonAfter="%"
                                                        max="100"
                                                        min="0"
                                                        value={prosentase}
                                                        placeholder="Prosentase Contoh: 40"
                                                        onChange={(val) =>
                                                            setProsentase(val)
                                                        }
                                                        onPressEnter={(e) => {
                                                            const event =
                                                                e.target as HTMLInputElement;
                                                            const isExist = form
                                                                .getFieldValue(
                                                                    "prosentase",
                                                                )
                                                                ?.includes(
                                                                    event.value,
                                                                );
                                                            if (
                                                                isNaN(
                                                                    Number(
                                                                        event.value,
                                                                    ),
                                                                ) ||
                                                                Number(
                                                                    event.value,
                                                                ) <= 0 ||
                                                                Number(
                                                                    event.value,
                                                                ) > 100 ||
                                                                isExist
                                                            )
                                                                return;

                                                            add(
                                                                event.value,
                                                                fields.length,
                                                            );
                                                            setProsentase("");
                                                        }}
                                                        style={{
                                                            width: "100%",
                                                        }}
                                                    />
                                                </>
                                            )}
                                        </Form.List>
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
                                            File Assessment
                                        </Title>
                                        <ControlledFileInput
                                            placeholder="File"
                                            label=""
                                            control={control}
                                            name="upload_file"
                                            labelCol={{ xs: 24 }}
                                            module="surveys"
                                        />
                                    </Col>
                                    <Col span={12} style={{ textAlign: "end" }}>
                                        <Button
                                            type="primary"
                                            target="_blank"
                                            className="btn-success"
                                            // href={download_template_survey}
                                        >
                                            Download Template Assessment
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

export default ProcessAssessmentDetail;
