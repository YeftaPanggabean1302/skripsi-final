import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import { Button, Col, Form, Input, Row, Select, Space, Switch, Typography } from "antd";
import React from "react";
import * as yup from "yup";

type TProps = {
    module_options: SelectOption[];
    sub_module_options: SelectOption[];
    trigger_status_options: SelectOption[];
    reminder_name_options: SelectOption[];
    data: TDataNotificationSetting;
};

type TDataNotificationSetting = {
    id: number;
    module: string;
    sub_module: string|null;
    is_trigger: boolean;
    trigger_status: string|null;
    subject: string;
    body: string;
    reminder_id: number;
    is_whatsapp: boolean;
    is_email: boolean;
    is_active: boolean;
};

type TEditNotificationSetting = {
    module: string;
    sub_module: string;
    is_trigger: boolean;
    trigger_status: string|null;
    subject: string;
    body: string;
    reminder_id: number;
    is_whatsapp: boolean;
    is_email: boolean;
    is_active: boolean;
};

const schema: yup.SchemaOf<TEditNotificationSetting> = yup.object().shape({
    module: yup.string().required("Input modul wajib diisi"),
    sub_module: yup.string().nullable(),
    is_trigger: yup.boolean(),
    trigger_status: yup.string().nullable(),
    subject: yup.string().required("Input subject wajib diisi"),
    body: yup.string().required("Input body wajib diisi"),
    reminder_id: yup.number().required("Input reminder wajib diisi"),
    is_whatsapp: yup.boolean(),
    is_email: yup.boolean(),
    is_active: yup.boolean(),
});

const yupSync = createYupSync(schema);

const Edit = (props: TProps): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { module_options, sub_module_options, reminder_name_options, trigger_status_options, data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    // watch
    const watchModule = Form.useWatch('module', form);
    const watchIsTrigger = Form.useWatch('is_trigger', form);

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
        return Inertia.put(`${EndpointRoute.UpdateNotification}/${data.id}`, formData, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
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
                    sub_module: data.sub_module,
                    is_trigger: data.is_trigger,
                    trigger_status: data.trigger_status,
                    subject: data.subject,
                    body: data.body,
                    reminder_id: data.reminder_id,
                    is_whatsapp: data.is_whatsapp,
                    is_email: data.is_email,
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
                                <Link
                                    href={`${Route.Notification}/${data.id}`}
                                >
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

                                    {watchModule === 'Proposal' && (
                                        <Form.Item
                                            name="sub_module"
                                            label="Sub Modul"
                                            rules={[yupSync]}
                                        >
                                            <Select
                                                placeholder="Pilih Sub Modul"
                                                options={sub_module_options}
                                            />
                                        </Form.Item>
                                    )}

                                    <Form.Item
                                        name="is_trigger"
                                        label="Trigger (Change Status)"
                                        rules={[yupSync]}
                                        valuePropName="checked"
                                    >
                                        <Switch />
                                    </Form.Item>

                                    {watchIsTrigger && (
                                        <Form.Item
                                            name="trigger_status"
                                            label="Trigger Status"
                                            rules={[yupSync]}
                                        >
                                            <Select
                                                placeholder="Pilih Trigger Status"
                                                options={trigger_status_options}
                                            />
                                        </Form.Item>
                                    )}

                                    <Form.Item
                                        name="subject"
                                        label="Subject"
                                        rules={[yupSync]}
                                    >
                                        <Input placeholder="Subject" />
                                    </Form.Item>

                                    <Form.Item
                                        name="body"
                                        label="Body"
                                        rules={[yupSync]}
                                    >
                                        <Input.TextArea placeholder="Body" />
                                    </Form.Item>

                                    <Form.Item
                                        name="reminder_id"
                                        label="Reminder"
                                        rules={[yupSync]}
                                    >
                                        <Select
                                            placeholder="Pilih Reminder"
                                            options={reminder_name_options}
                                        />
                                    </Form.Item>

                                    <Form.Item
                                        name="is_whatsapp"
                                        label="Notif WhatsApp"
                                        rules={[yupSync]}
                                        valuePropName="checked"
                                    >
                                        <Switch />
                                    </Form.Item>

                                    <Form.Item
                                        name="is_email"
                                        label="Notif Email"
                                        rules={[yupSync]}
                                        valuePropName="checked"
                                    >
                                        <Switch />
                                    </Form.Item>

                                    <Form.Item
                                        name="is_active"
                                        label="Status"
                                        rules={[yupSync]}
                                        valuePropName="checked"
                                    >
                                        <Switch />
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
