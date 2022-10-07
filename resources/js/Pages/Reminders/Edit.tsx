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
    reminder_name_options: SelectOption[];
    reminder_every_options: SelectOption[];
    data: TDataReminder;
};

type TDataReminder = {
    id: number;
    name: string;
    duration_day: number;
    remind_day: number;
    is_repeat: boolean;
    is_active: boolean;
    every: string;
};

type TEditReminder = {
    name: string;
    duration_day: number;
    remind_day: number;
    is_repeat: boolean;
    is_active: boolean;
    every: string;
};

const schema: yup.SchemaOf<TEditReminder> = yup.object().shape({
    name: yup.string(),
    duration_day: yup.number(),
    remind_day: yup.number(),
    is_repeat: yup.boolean(),
    is_active: yup.boolean(),
    every: yup.string(),
});

const yupSync = createYupSync(schema);

const Edit = (props: TProps): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { reminder_name_options, reminder_every_options, data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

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
        return Inertia.put(`${EndpointRoute.UpdateReminder}/${data.id}`, formData, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    return (
        <Main
            title="Edit Reminder"
            breadcrumbs={[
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
                                    href={`${Route.Reminder}/${data.id}`}
                                >
                                    Batalkan
                                </Link>
                            </Button>
                        </Space>
                    </Row>

                    <BoxContainer
                        title={
                            <Typography.Title level={5}>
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
                                        rules={[yupSync]}
                                    >
                                        <Select
                                            placeholder="Pilih Reminder"
                                            options={reminder_name_options}
                                        />
                                    </Form.Item>

                                    <Form.Item
                                        name="duration_day"
                                        label="Durasi (Hari)"
                                        rules={[yupSync]}
                                    >
                                        <Input type="number" placeholder="Jumlah hari penyelesaian tiap langkah" />
                                    </Form.Item>

                                    <Form.Item
                                        name="remind_day"
                                        label="Reminder (Hari)"
                                        rules={[yupSync]}
                                    >
                                        <Input type="number" placeholder="Jumlah hari sebelum hari H" />
                                    </Form.Item>

                                    <Form.Item
                                        name="is_repeat"
                                        label="Repeat"
                                        rules={[yupSync]}
                                        valuePropName="checked"
                                    >
                                        <Switch />
                                    </Form.Item>

                                    <Form.Item
                                        name="every"
                                        label="Every"
                                        rules={[yupSync]}
                                    >
                                        <Select
                                            placeholder="Reminder diulang tiap?"
                                            options={reminder_every_options}
                                        />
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
