import React, { useEffect } from "react";
import { Button, Row, Form, Space, Input, Select, Typography, Col } from "antd";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import { Route, EndpointRoute } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { useServerFormError } from "@/Utils/error";
import {
    TDataStakeholder,
    TFormStakeholder,
    titles,
    TPropsFormStakeholder,
} from "@/Modules/Stakeholders";
import { PlusOutlined, CloseOutlined } from "@ant-design/icons";
import { createYupSync, phoneRegExp } from "@/Utils/utils";
import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";

const schema: yup.SchemaOf<TFormStakeholder> = yup.object().shape({
    name: yup.string().required("Field cp stakeholder wajib diisi"),
    title: yup.string().required("Field title wajib diisi"),
    department: yup.string().required("Field jabatan wajib diisi"),
    scr: yup.string().required("Field SCR wajib diisi"),
    institution: yup.string().required("Field institusi wajib diisi"),
    directorate: yup.string().nullable(),
    address: yup.string().required("Field alamat wajib diisi"),
    scr_division: yup.string().required("Field devisi SCR wajib diisi"),
    stakeholder_group: yup
        .string()
        .required("Field group stakeholder wajib diisi"),
    proposer: yup.string().required("Field nama pengusul wajib diisi"),
    phone: yup.array(
        yup
            .string()
            .required("Field no telepon wajib diisi")
            .matches(phoneRegExp, "Field no telepon tidak valid"),
    ),
    mobile: yup
        .string()
        .required("Field mobile wajib diisi")
        .matches(phoneRegExp, "Field mobile tidak valid"),
    fax: yup.array(yup.string()),
    email: yup.array(
        yup
            .string()
            .required("Field email wajib diisi")
            .email("Field email tidak valid"),
    ),
});

const formItemLayoutWithLabel = {
    wrapperCol: { span: 24 },
};
const formItemLayoutWithOutLabel = {
    wrapperCol: { span: 20, offset: 4 },
};

const yupSync = createYupSync(schema);

type TPropsStakeholder = TPropsFormStakeholder & {
    data: TDataStakeholder;
};

const EditPage = (props: TPropsStakeholder) => {
    const { data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const { error } = props;

    useEffect(() => {
        const {
            phone1,
            phone2,
            phone3,
            phone4,
            fax1,
            fax2,
            email1,
            email2,
            email3,
            email4,
            ...rest
        } = data;
        form.setFieldsValue({
            ...rest,
            phone: [phone1, phone2, phone3, phone4].filter((phone) => phone),
            fax: [fax1, fax2].filter((fax) => fax),
            email: [email1, email2, email3, email4].filter((email) => email),
        });
    }, []);

    const onFormSubmit = ({ phone, fax, email, ...rest }) => {
        const payload = {
            ...rest,
            phone1: phone[0],
            phone2: phone[1],
            phone3: phone[2],
            phone4: phone[3],
            fax1: fax[0],
            fax2: fax[1],
            email1: email[0],
            email2: email[1],
            email3: email[2],
            email4: email[3],
        };
        setIsLoading(true);
        Inertia.put(`${EndpointRoute.UpdateStakeholder}/${data.id}`, payload, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const handleSetDynamicInput = (fieldName, valueArr, index) => {
        // filter not null value
        const filteredValue = valueArr.filter((val) => val);
        form.setFields([
            {
                name: fieldName,
                value: [undefined, ...filteredValue],
            },
        ]);
        if (!valueArr[0]) {
            form.setFields([
                {
                    name: [fieldName, index],
                    errors: [
                        "Mohon untuk mengisi field sebelum menambahkan data lain",
                    ],
                },
            ]);
        }
    };

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleCancel = () => {
        Inertia.replace(`${Route.Stakeholders}/${data.id}`);
    };

    return (
        <>
            <Main
                title="Edit Stakeholder"
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Stakeholder", href: Route.Stakeholders },
                    {
                        label: "Edit Stakeholder",
                        href: `${Route.UpdateStakeholder}/${data.id}`,
                    },
                ]}
            >
                <Form
                    form={form}
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={onFormSubmit}
                    layout="vertical"
                >
                    <Row
                        align="middle"
                        justify="end"
                        style={{ marginBottom: "10px" }}
                    >
                        <Space direction="horizontal">
                            <Button type="ghost" onClick={handleCancel}>
                                Batal
                            </Button>
                            <Button
                                loading={isLoading}
                                type="primary"
                                htmlType="submit"
                            >
                                Kirim
                            </Button>
                            <BoxContainer
                                title={
                                    <Typography.Title level={5}>
                                        Edit Stakeholder
                                    </Typography.Title>
                                }
                            >
                                <Container>
                                    <Row gutter={30}>
                                        <Col md={{ span: 12 }}>
                                            <Form.Item label="Nama Pengusul">
                                                <Input.Group compact>
                                                    <Form.Item
                                                        noStyle
                                                        name="title"
                                                        rules={[yupSync]}
                                                    >
                                                        <Select
                                                            style={{
                                                                width: "150px",
                                                            }}
                                                            placeholder="Pilih title"
                                                            options={titles.map(
                                                                (title) => ({
                                                                    value: title,
                                                                    label: title,
                                                                }),
                                                            )}
                                                        />
                                                    </Form.Item>
                                                    <Form.Item
                                                        noStyle
                                                        name="proposer"
                                                        rules={[yupSync]}
                                                    >
                                                        <Input
                                                            style={{
                                                                width: "calc(100% - 150px)",
                                                            }}
                                                        />
                                                    </Form.Item>
                                                </Input.Group>
                                            </Form.Item>
                                            <Form.Item
                                                label="Jabatan"
                                                name="department"
                                            >
                                                <Input />
                                            </Form.Item>
                                            <Form.Item
                                                label="Nama SCR"
                                                name="scr"
                                                rules={[yupSync]}
                                            >
                                                <Input />
                                            </Form.Item>
                                            <Form.Item
                                                label="Divisi SCR"
                                                name="scr_division"
                                                initialValue="DSP"
                                                rules={[yupSync]}
                                            >
                                                <Input disabled />
                                            </Form.Item>
                                            <Form.Item
                                                label="Institusi"
                                                name="institution"
                                                rules={[yupSync]}
                                            >
                                                <Input />
                                            </Form.Item>
                                            <Form.Item
                                                label="Direktorat"
                                                name="directorate"
                                                rules={[yupSync]}
                                            >
                                                <Input />
                                            </Form.Item>
                                            <Form.Item
                                                label="Alamat"
                                                name="address"
                                                rules={[yupSync]}
                                            >
                                                <Input.TextArea />
                                            </Form.Item>
                                        </Col>
                                        <Col md={{ span: 12 }}>
                                            <Form.Item
                                                label="Group Stakeholder"
                                                name="stakeholder_group"
                                                initialValue="TJSL"
                                                rules={[yupSync]}
                                            >
                                                <Input disabled />
                                            </Form.Item>
                                            <Form.Item
                                                label="CP Stakeholder"
                                                name="name"
                                                rules={[yupSync]}
                                            >
                                                <Input />
                                            </Form.Item>
                                            <Form.Item
                                                label="Mobile"
                                                name="mobile"
                                                rules={[yupSync]}
                                            >
                                                <Input />
                                            </Form.Item>
                                            <Form.List
                                                name="phone"
                                                initialValue={[undefined]}
                                            >
                                                {(fields, { add, remove }) => {
                                                    return (
                                                        <>
                                                            {fields.map(
                                                                (field, i) => (
                                                                    <Form.Item
                                                                        key={
                                                                            field.key
                                                                        }
                                                                        {...(i ===
                                                                        0
                                                                            ? formItemLayoutWithLabel
                                                                            : formItemLayoutWithOutLabel)}
                                                                        label={
                                                                            i ===
                                                                            0
                                                                                ? "No Telepon"
                                                                                : ""
                                                                        }
                                                                        {...(error
                                                                            ?.errors[
                                                                            `phone${
                                                                                field.name +
                                                                                1
                                                                            }`
                                                                        ] && {
                                                                            validateStatus:
                                                                                "error",
                                                                            help: error
                                                                                ?.errors[
                                                                                `phone${
                                                                                    field.name +
                                                                                    1
                                                                                }`
                                                                            ],
                                                                        })}
                                                                    >
                                                                        <Form.Item
                                                                            {...field}
                                                                            name={
                                                                                field.name
                                                                            }
                                                                            noStyle
                                                                            rules={[
                                                                                yupSync,
                                                                            ]}
                                                                        >
                                                                            <Input
                                                                                suffix={
                                                                                    i ===
                                                                                    0 ? (
                                                                                        <Button
                                                                                            type="primary"
                                                                                            onClick={() => {
                                                                                                if (
                                                                                                    fields.length <
                                                                                                    4
                                                                                                ) {
                                                                                                    add();
                                                                                                    const currentFieldVal =
                                                                                                        form.getFieldsValue();
                                                                                                    const currentPhoneVal =
                                                                                                        currentFieldVal.phone;

                                                                                                    handleSetDynamicInput(
                                                                                                        "phone",
                                                                                                        currentPhoneVal,
                                                                                                        field.name,
                                                                                                    );
                                                                                                }
                                                                                            }}
                                                                                        >
                                                                                            <PlusOutlined />
                                                                                        </Button>
                                                                                    ) : (
                                                                                        <Button
                                                                                            type="primary"
                                                                                            danger
                                                                                            onClick={() =>
                                                                                                remove(
                                                                                                    field.name,
                                                                                                )
                                                                                            }
                                                                                        >
                                                                                            <CloseOutlined />
                                                                                        </Button>
                                                                                    )
                                                                                }
                                                                            />
                                                                        </Form.Item>
                                                                    </Form.Item>
                                                                ),
                                                            )}
                                                        </>
                                                    );
                                                }}
                                            </Form.List>
                                            <Form.List
                                                name="fax"
                                                initialValue={[undefined]}
                                            >
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(
                                                            (field, i) => (
                                                                <Form.Item
                                                                    key={
                                                                        field.key
                                                                    }
                                                                    {...(i === 0
                                                                        ? formItemLayoutWithLabel
                                                                        : formItemLayoutWithOutLabel)}
                                                                    label={
                                                                        i === 0
                                                                            ? "Fax"
                                                                            : ""
                                                                    }
                                                                    {...(error
                                                                        ?.errors[
                                                                        `fax${
                                                                            field.name +
                                                                            1
                                                                        }`
                                                                    ] && {
                                                                        validateStatus:
                                                                            "error",
                                                                        help: error
                                                                            ?.errors[
                                                                            `fax${
                                                                                field.name +
                                                                                1
                                                                            }`
                                                                        ],
                                                                    })}
                                                                >
                                                                    <Form.Item
                                                                        {...field}
                                                                        name={
                                                                            field.name
                                                                        }
                                                                        noStyle
                                                                        rules={[
                                                                            yupSync,
                                                                        ]}
                                                                    >
                                                                        <Input
                                                                            suffix={
                                                                                i ===
                                                                                0 ? (
                                                                                    <Button
                                                                                        type="primary"
                                                                                        onClick={() => {
                                                                                            if (
                                                                                                fields.length <
                                                                                                2
                                                                                            ) {
                                                                                                add();
                                                                                                const currentFieldVal =
                                                                                                    form.getFieldsValue();
                                                                                                const currentFaxVal =
                                                                                                    currentFieldVal.fax;

                                                                                                handleSetDynamicInput(
                                                                                                    "fax",
                                                                                                    currentFaxVal,
                                                                                                    field.name,
                                                                                                );
                                                                                            }
                                                                                        }}
                                                                                    >
                                                                                        <PlusOutlined />
                                                                                    </Button>
                                                                                ) : (
                                                                                    <Button
                                                                                        type="primary"
                                                                                        danger
                                                                                        onClick={() =>
                                                                                            remove(
                                                                                                field.name,
                                                                                            )
                                                                                        }
                                                                                    >
                                                                                        <CloseOutlined />
                                                                                    </Button>
                                                                                )
                                                                            }
                                                                        />
                                                                    </Form.Item>
                                                                </Form.Item>
                                                            ),
                                                        )}
                                                    </>
                                                )}
                                            </Form.List>
                                            <Form.List
                                                name="email"
                                                initialValue={[undefined]}
                                            >
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(
                                                            (field, i) => (
                                                                <Form.Item
                                                                    key={
                                                                        field.key
                                                                    }
                                                                    {...(i === 0
                                                                        ? formItemLayoutWithLabel
                                                                        : formItemLayoutWithOutLabel)}
                                                                    label={
                                                                        i === 0
                                                                            ? "Email"
                                                                            : ""
                                                                    }
                                                                    {...(error
                                                                        ?.errors[
                                                                        `email${
                                                                            field.name +
                                                                            1
                                                                        }`
                                                                    ] && {
                                                                        validateStatus:
                                                                            "error",
                                                                        help: error
                                                                            ?.errors[
                                                                            `email${
                                                                                field.name +
                                                                                1
                                                                            }`
                                                                        ],
                                                                    })}
                                                                >
                                                                    <Form.Item
                                                                        {...field}
                                                                        name={
                                                                            field.name
                                                                        }
                                                                        noStyle
                                                                        rules={[
                                                                            yupSync,
                                                                        ]}
                                                                    >
                                                                        <Input
                                                                            suffix={
                                                                                i ===
                                                                                0 ? (
                                                                                    <Button
                                                                                        type="primary"
                                                                                        onClick={() => {
                                                                                            if (
                                                                                                fields.length <
                                                                                                4
                                                                                            ) {
                                                                                                add();
                                                                                                const currentFieldVal =
                                                                                                    form.getFieldsValue();
                                                                                                const currentEmailVal =
                                                                                                    currentFieldVal.email;

                                                                                                handleSetDynamicInput(
                                                                                                    "email",
                                                                                                    currentEmailVal,
                                                                                                    field.name,
                                                                                                );
                                                                                            }
                                                                                        }}
                                                                                    >
                                                                                        <PlusOutlined />
                                                                                    </Button>
                                                                                ) : (
                                                                                    <Button
                                                                                        type="primary"
                                                                                        danger
                                                                                        onClick={() =>
                                                                                            remove(
                                                                                                field.name,
                                                                                            )
                                                                                        }
                                                                                    >
                                                                                        <CloseOutlined />
                                                                                    </Button>
                                                                                )
                                                                            }
                                                                        />
                                                                    </Form.Item>
                                                                </Form.Item>
                                                            ),
                                                        )}
                                                    </>
                                                )}
                                            </Form.List>
                                        </Col>
                                    </Row>
                                </Container>
                            </BoxContainer>
                        </Space>
                    </Row>
                </Form>
            </Main>
        </>
    );
};

export default EditPage;
