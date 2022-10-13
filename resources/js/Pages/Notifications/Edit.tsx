import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import RichTextInput from "@/Components/Form/Inputs/RichTextInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import TagInput from "@/Components/Form/Inputs/TagInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Col,
    Form,
    Input,
    Radio,
    Row,
    Select,
    Space,
    Typography,
} from "antd";
import React from "react";
import * as yup from "yup";

type TProps = {
    module_options: SelectOption[];
    to_options: SelectOption[];
    data: TDataNotificationSetting;
};

type TDataNotificationSetting = {
    id: number;
    module: string;
    to_value: number;
    to_label: string;
    to: string;
    cc: string | null;
    bcc: string | null;
    subject: string;
    body: string;
    reminder_id: number;
    is_whatsapp: boolean;
    is_email: boolean;
    is_active: boolean;
};

type TEditNotificationSetting = {
    module: string;
    send_via: string;
    to_id: string;
    cc: string | null;
    bcc: string | null;
    subject: string | null;
    body: string;
    is_active: boolean;
};

const schema: yup.SchemaOf<TEditNotificationSetting> = yup.object().shape({
    module: yup.string().required("Input modul wajib diisi"),
    send_via: yup.string().required("Input kirim wajib diisi"),
    to_id: yup.string().nullable(),
    cc: yup.string().nullable(),
    bcc: yup.string().nullable(),
    subject: yup.string().nullable(),
    body: yup.string().required("Input deskripsi wajib diisi"),
    is_active: yup.boolean(),
});

const yupSync = createYupSync(schema);

const Edit = (props: TProps): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { module_options, to_options, data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    // watch
    const watchSendVia = Form.useWatch("send_via", form);

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, (key, obj) =>
            form.setFields([
                {
                    name: key,
                    errors: [obj.message],
                },
            ]),
        );
    });

    const handleSubmit = (formData) => {
        setIsLoading(true);
        return Inertia.put(
            `${EndpointRoute.UpdateNotification}/${data.id}`,
            formData,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    return (
        <Main
            title="Edit Notifikasi"
            breadcrumbs={[
                { label: "Daftar Notifikasi", href: Route.Notification },
                { label: "Edit Notifikasi", href: null },
            ]}
        >
            <Form
                form={form}
                colon={false}
                style={{ width: "100%" }}
                onFinish={handleSubmit}
                layout="vertical"
                initialValues={{
                    module: data.module,
                    to_id: data.to_value,
                    cc: data.cc,
                    bcc: data.bcc,
                    subject: data.subject,
                    body: data.body,
                    send_via: data.is_email ? "email" : "whatsapp",
                    is_active: data.is_active,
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
                                <Link href={`${Route.Notification}/${data.id}`}>
                                    Batalkan
                                </Link>
                            </Button>
                        </Space>
                    </Row>

                    <BoxContainer
                        title={
                            <Typography.Title level={5}>
                                Form Edit Notifikasi
                            </Typography.Title>
                        }
                    >
                        <Container>
                            <Row gutter={30}>
                                <Col md={{ span: 12 }}>
                                    <Form.Item
                                        name="module"
                                        label="Modul"
                                        rules={[yupSync]}
                                    >
                                        <Select
                                            placeholder="Pilih Modul"
                                            options={module_options}
                                        />
                                    </Form.Item>

                                    <Form.Item
                                        name="send_via"
                                        label="Kirim Via"
                                        rules={[yupSync]}
                                    >
                                        <Radio.Group
                                            defaultValue="email"
                                            buttonStyle="solid"
                                        >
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
                                        rules={[yupSync]}
                                        extra="Jika di kosongkan maka notifikasi ini akan di kirim berdasarkan pengguna yang terkait dengan nama modul"
                                    >
                                        <Select
                                            placeholder="Pilih To"
                                            options={to_options}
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
                                                rules={[yupSync]}
                                                normalize={(value) => {
                                                    if (value.length) {
                                                        return value.join(",");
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
                                                rules={[yupSync]}
                                                normalize={(value) => {
                                                    if (value.length) {
                                                        return value.join(",");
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
                                                rules={[yupSync]}
                                            >
                                                <Input placeholder="Judul" />
                                            </Form.Item>
                                        </>
                                    )}

                                    <Form.Item
                                        name="body"
                                        label="Deskripsi"
                                        rules={[yupSync]}
                                    >
                                        <RichTextInput />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Container>
                    </BoxContainer>
                </Space>
            </Form>
        </Main>
    );
};

export default Edit;
