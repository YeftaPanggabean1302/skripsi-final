import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import RichTextInput from "@/Components/Form/Inputs/RichTextInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import TagInput from "@/Components/Form/Inputs/TagInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { TDataReminder, TFormReminder } from "@/Modules/Reminder";
import {
    excludeWhatsappVariables,
    templateVariables,
} from "@/Modules/Reminder/Data/Reminder";
import { useServerFormError } from "@/Utils/error";
import { useFetch } from "@/Utils/hooks";
import { createYupSync, normalizeArticle } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Col,
    Form,
    Input,
    List,
    Radio,
    Row,
    Select,
    Space,
    Switch,
    Typography,
} from "antd";
import Axios, { AxiosResponse } from "axios";
import React, { useRef } from "react";
import ReactQuill from "react-quill";
import * as yup from "yup";

type TProps = {
    reminder_name_options: SelectOption[];
    reminder_every_options: SelectOption[];
    whatsapp_template_options: SelectOption[];
    data: TDataReminder;
};

interface IFetchToIds {
    data: SelectOption[];
}

const schema: yup.SchemaOf<TFormReminder> = yup.object().shape({
    name: yup.string().required("Field nama wajib diisi"),
    duration_day: yup.number().nullable().required("Field durasi wajib diisi"),
    remind_day: yup.number().nullable().required("Field reminder wajib diisi"),
    is_repeat: yup.boolean(),
    is_active: yup.boolean(),
    every: yup.string().when("is_repeat", {
        is: true,
        then: yup.string().required("Field every wajib diisi"),
    }),
    to_id: yup.string().nullable(),
    send_via: yup
        .string()
        .equals(["email", "whatsapp"])
        .required("Field send via wajib diisi"),
    body: yup.string().required("Field body wajib diisi"),
    cc: yup.string().nullable(),
    bcc: yup.string().nullable(),
    subject: yup.string().when("send_via", {
        is: "email",
        then: yup.string().required("Field judul wajib diisi"),
    }),
    whatsapp_template_id: yup
        .number()
        .required()
        .when("send_via", {
            is: "whatsapp",
            then: yup
                .number()
                .nullable()
                .required("Field template name wajib diisi"),
        }),
});

const yupSync = createYupSync(schema);

const Edit = (props: TProps): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { reminder_name_options, reminder_every_options, data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const inputBodyRef = useRef<ReactQuill>(null);
    const [form] = Form.useForm();

    const watchName = Form.useWatch("name", form);
    const watchIsRepeat = Form.useWatch("is_repeat", form);
    const watchSendVia = Form.useWatch("send_via", form);

    const { data: TosData } = useFetch<AxiosResponse<IFetchToIds> | undefined>(
        ["to-users", watchName],
        () => {
            if (watchName) {
                return Axios.post(EndpointRoute.SelectOptionsTosByReminder, {
                    columns: "name",
                    module: watchName,
                });
            }
        },
    );

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleSubmit = (formData) => {
        setIsLoading(true);
        return Inertia.put(
            `${EndpointRoute.UpdateReminder}/${data.id}`,
            { ...formData, body: normalizeArticle(formData.body) },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const handleBodyTemplate = (value) => {
        const editor = inputBodyRef.current.getEditor();
        const range = editor.getSelection(true);

        editor.insertText(range.index, value, "user");

        editor.setSelection({
            index: range.index + value.length + 1,
            length: range.length,
        });
    };

    return (
        <Main title="Edit Reminder">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Reminder", href: Route.Reminder },
                    { label: "Edit Reminder", href: null },
                ]}
            >
                <Form
                    form={form}
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={handleSubmit}
                    layout="vertical"
                    initialValues={{
                        name: data.name,
                        duration_day: data.duration_day,
                        remind_day: data.remind_day,
                        is_repeat: data.is_repeat,
                        is_active: data.is_active,
                        every: data.every,
                        send_via:
                            (data.is_email && "email") ||
                            (data.is_whatsapp && "whatsapp"),
                        to_id: data.to_value,
                        cc: data.cc,
                        bcc: data.bcc,
                        subject: data.subject,
                        body: data.body,
                        whatsapp_template_id: data.template_id,
                    }}
                >
                    <Space
                        direction="vertical"
                        size="middle"
                        style={{ display: "flex" }}
                    >
                        <Row align="middle" justify="space-between">
                            <HeaderTitle title="" />

                            <Space direction="horizontal">
                                <Button
                                    loading={isLoading}
                                    type="primary"
                                    htmlType="submit"
                                >
                                    Simpan
                                </Button>
                                <Button type="primary" danger>
                                    <Link href={`${Route.Reminder}/${data.id}`}>
                                        Batalkan
                                    </Link>
                                </Button>
                            </Space>
                        </Row>

                        <BoxContainer
                            title={
                                <Typography.Title
                                    style={{ color: "white" }}
                                    level={5}
                                >
                                    Form Edit Reminder
                                </Typography.Title>
                            }
                        >
                            <Container>
                                <Row gutter={30}>
                                    <Col md={{ span: 12 }}>
                                        <Form.Item
                                            name="name"
                                            label="Nama Reminder"
                                            rules={[yupSync("name")]}
                                        >
                                            <Select
                                                placeholder="Pilih Reminder"
                                                options={reminder_name_options}
                                                onChange={() => {
                                                    form.setFields([
                                                        {
                                                            name: "to_id",
                                                            value: undefined,
                                                        },
                                                    ]);
                                                }}
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="duration_day"
                                            label="Durasi (Hari)"
                                            rules={[yupSync("duration_day")]}
                                        >
                                            <Input
                                                type="number"
                                                placeholder="Jumlah hari penyelesaian tiap langkah"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="remind_day"
                                            label="Reminder (Hari)"
                                            rules={[yupSync("remind_day")]}
                                        >
                                            <Input
                                                type="number"
                                                placeholder="Jumlah hari sebelum hari H"
                                            />
                                        </Form.Item>

                                        <Form.Item
                                            name="is_repeat"
                                            label="Repeat"
                                            rules={[yupSync("is_repeat")]}
                                            valuePropName="checked"
                                        >
                                            <Switch />
                                        </Form.Item>

                                        {watchIsRepeat && (
                                            <Form.Item
                                                name="every"
                                                label="Every"
                                                rules={[yupSync("every")]}
                                            >
                                                <Select
                                                    placeholder="Reminder diulang tiap?"
                                                    options={
                                                        reminder_every_options
                                                    }
                                                />
                                            </Form.Item>
                                        )}

                                        <Form.Item
                                            name="is_active"
                                            label="Status"
                                            rules={[yupSync("is_active")]}
                                            valuePropName="checked"
                                        >
                                            <Switch />
                                        </Form.Item>

                                        <Form.Item
                                            name="send_via"
                                            label="Send via"
                                            rules={[yupSync("send_via")]}
                                        >
                                            <Radio.Group buttonStyle="solid">
                                                <Radio.Button value="email">
                                                    Email
                                                </Radio.Button>
                                                <Radio.Button value="whatsapp">
                                                    WhatsApp
                                                </Radio.Button>
                                            </Radio.Group>
                                        </Form.Item>

                                        <Form.Item
                                            name="to_id"
                                            label="To"
                                            rules={[yupSync("to_id")]}
                                            extra="Jika di kosongkan maka reminder ini akan di kirim berdasarkan pengguna yang terkait dengan nama reminder"
                                        >
                                            <Select
                                                placeholder="Pilih Dikirim ke pengguna"
                                                options={TosData?.data.data}
                                                optionFilterProp="label"
                                                showSearch
                                                virtual
                                                allowClear
                                            />
                                        </Form.Item>

                                        {watchSendVia === "email" && (
                                            <>
                                                <Form.Item
                                                    name="cc"
                                                    label="Cc"
                                                    rules={[yupSync("cc")]}
                                                    normalize={(value) => {
                                                        if (value.length) {
                                                            return value.join(
                                                                ",",
                                                            );
                                                        } else {
                                                            return;
                                                        }
                                                    }}
                                                >
                                                    <TagInput placeholder="Cc" />
                                                </Form.Item>

                                                <Form.Item
                                                    name="bcc"
                                                    label="Bcc"
                                                    rules={[yupSync("bcc")]}
                                                    normalize={(value) => {
                                                        if (value.length) {
                                                            return value.join(
                                                                ",",
                                                            );
                                                        } else {
                                                            return;
                                                        }
                                                    }}
                                                >
                                                    <TagInput placeholder="Bcc" />
                                                </Form.Item>

                                                <Form.Item
                                                    name="subject"
                                                    label="Judul"
                                                    rules={[yupSync("subject")]}
                                                >
                                                    <Input placeholder="Judul" />
                                                </Form.Item>
                                            </>
                                        )}
                                        {watchSendVia === "whatsapp" && (
                                            <>
                                                <Form.Item
                                                    name="whatsapp_template_id"
                                                    label="Template Name"
                                                    rules={[
                                                        yupSync(
                                                            "whatsapp_template_id",
                                                        ),
                                                    ]}
                                                >
                                                    <Select
                                                        options={
                                                            props.whatsapp_template_options
                                                        }
                                                        placeholder="Template Name dari jatis"
                                                    />
                                                </Form.Item>
                                            </>
                                        )}
                                    </Col>
                                </Row>

                                <Row gutter={30}>
                                    <Col span={12}>
                                        <Form.Item
                                            name="body"
                                            label={
                                                watchSendVia === "email"
                                                    ? "Body"
                                                    : "Keterangan"
                                            }
                                            rules={[yupSync("body")]}
                                        >
                                            <RichTextInput
                                                ref={inputBodyRef}
                                                placeholder="Body"
                                            />
                                        </Form.Item>
                                    </Col>
                                    {watchSendVia === "email" && (
                                        <Col span={12}>
                                            <Form.Item label="Variable Templates">
                                                <div
                                                    style={{
                                                        height: 350,
                                                        overflow: "auto",
                                                    }}
                                                >
                                                    <List
                                                        dataSource={
                                                            (watchSendVia ===
                                                                "whatsapp" &&
                                                                templateVariables.filter(
                                                                    (
                                                                        variable,
                                                                    ) =>
                                                                        !excludeWhatsappVariables.includes(
                                                                            variable.name,
                                                                        ),
                                                                )) ||
                                                            (watchSendVia ===
                                                                "email" &&
                                                                templateVariables) ||
                                                            []
                                                        }
                                                        renderItem={(item) => (
                                                            <List.Item
                                                                key={item.name}
                                                            >
                                                                <Row
                                                                    gutter={12}
                                                                    align="middle"
                                                                    style={{
                                                                        width: "100%",
                                                                    }}
                                                                >
                                                                    <Col
                                                                        span={
                                                                            12
                                                                        }
                                                                    >
                                                                        <Button
                                                                            type="dashed"
                                                                            block
                                                                            onClick={() =>
                                                                                handleBodyTemplate(
                                                                                    item.name,
                                                                                )
                                                                            }
                                                                        >
                                                                            {
                                                                                item.name
                                                                            }
                                                                        </Button>
                                                                    </Col>
                                                                    <Col
                                                                        span={
                                                                            12
                                                                        }
                                                                    >
                                                                        <Typography.Text type="secondary">
                                                                            {
                                                                                item.description
                                                                            }
                                                                        </Typography.Text>
                                                                    </Col>
                                                                </Row>
                                                            </List.Item>
                                                        )}
                                                    />
                                                </div>
                                            </Form.Item>
                                        </Col>
                                    )}
                                </Row>
                            </Container>
                        </BoxContainer>
                    </Space>
                </Form>
            </MainContent>
        </Main>
    );
};

export default Edit;
