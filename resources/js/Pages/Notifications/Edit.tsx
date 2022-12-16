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
import {
    TDataNotificationSetting,
    TFormNotificationSetting,
} from "@/Modules/Notifications";
import {
    excludeWhatsappVariables,
    templateVariablesApproval,
    templateVariablesApprovalResult,
    templateVariablesFeedback,
} from "@/Modules/Notifications/Data/Notification";
import { useServerFormError } from "@/Utils/error";
import { useFetch } from "@/Utils/hooks";
import { createYupSync, normalizeArticle } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Checkbox,
    Col,
    Form,
    Input,
    List,
    Radio,
    Row,
    Select,
    Space,
    Typography,
} from "antd";
import { CheckboxChangeEvent } from "antd/lib/checkbox";
import Axios, { AxiosResponse } from "axios";
import React, { useMemo, useRef } from "react";
import ReactQuill from "react-quill";
import * as yup from "yup";

type TProps = {
    module_options: SelectOption[];
    whatsapp_template_options: SelectOption[];
    data: TDataNotificationSetting;
};

interface IFetchToIds {
    data: SelectOption[];
}

interface IFetchTrigger {
    data: SelectOption[];
}

const schema: yup.SchemaOf<TFormNotificationSetting> = yup.object().shape({
    module: yup.string().required("Input modul wajib diisi"),
    trigger: yup.string().required("Input trigger wajib diisi"),
    send_via: yup.string().required("Input kirim wajib diisi"),
    to_id: yup.string().nullable(),
    cc: yup.string().nullable(),
    bcc: yup.string().nullable(),
    subject: yup.string().nullable(),
    template_namespace: yup.string().nullable(),
    template_name: yup.string().nullable(),
    body: yup.string().required("Input deskripsi wajib diisi"),
    is_active: yup.boolean(),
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
    const { module_options, data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const inputBodyRef = useRef<ReactQuill>(null);
    const [form] = Form.useForm();
    const [isActiveLabel, setIsActiveLabel] = React.useState(
        data.is_active ? "Aktif" : "Tidak Aktif",
    );
    const [isActiveValue, setIsActiveValue] = React.useState(data.is_active);

    // watch
    const watchSendVia = Form.useWatch("send_via", form);
    const watchModule = Form.useWatch("module", form);
    const watchTrigger = Form.useWatch("trigger", form);

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleSubmit = (formData) => {
        setIsLoading(true);
        return Inertia.put(
            `${EndpointRoute.UpdateNotification}/${data.id}`,
            { ...formData, body: normalizeArticle(formData.body) },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const templateVariables = useMemo(() => {
        switch (watchTrigger) {
            case "Persetujuan":
                return templateVariablesApproval;
            case "Disetujui/Ditolak":
                return templateVariablesApprovalResult;
            case "Masukan/Direvisi":
                return templateVariablesFeedback;
            default:
                return [];
        }
    }, [watchTrigger, watchModule]);

    const handleBodyTemplate = (value) => {
        const editor = inputBodyRef.current.getEditor();
        const range = editor.getSelection(true);

        editor.insertText(range.index, value, "user");

        editor.setSelection({
            index: range.index + value.length + 1,
            length: range.length,
        });
    };

    const { data: TriggerData } = useFetch<
        AxiosResponse<IFetchTrigger> | undefined
    >(["trigger", watchModule], () => {
        if (watchModule) {
            return Axios.post(EndpointRoute.SelectOptionsTriggersByModule, {
                module: watchModule,
            });
        }
    });

    const { data: TosData } = useFetch<AxiosResponse<IFetchToIds> | undefined>(
        ["to-users", watchModule],
        () => {
            if (watchModule) {
                return Axios.post(EndpointRoute.SelectOptionsTosByModule, {
                    columns: "name",
                    module: watchModule,
                });
            }
        },
    );

    const handleIsActiveChange = (e: CheckboxChangeEvent) => {
        setIsActiveValue(e.target.checked);
        setIsActiveLabel(e.target.checked ? "Aktif" : "Tidak Aktif");
    };

    return (
        <Main title="Edit Notifikasi">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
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
                        trigger: data.trigger,
                        to_id: data.to_value,
                        cc: data.cc,
                        bcc: data.bcc,
                        subject: data.subject,
                        whatsapp_template_id: data.template_id,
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
                                <Typography.Title
                                    style={{ color: "white" }}
                                    level={5}
                                >
                                    Edit Notifikasi
                                </Typography.Title>
                            }
                        >
                            <Container>
                                <Row gutter={30}>
                                    <Col md={{ span: 14 }}>
                                        <Row gutter={30}>
                                            <Col span={12}>
                                                <Form.Item
                                                    name="module"
                                                    label="Modul"
                                                    rules={[yupSync("module")]}
                                                >
                                                    <Select
                                                        placeholder="Pilih Modul"
                                                        options={module_options}
                                                        onChange={() => {
                                                            form.setFields([
                                                                {
                                                                    name: "trigger",
                                                                    value: undefined,
                                                                },
                                                                {
                                                                    name: "to_id",
                                                                    value: undefined,
                                                                },
                                                            ]);
                                                        }}
                                                    />
                                                </Form.Item>
                                            </Col>
                                            <Col span={12}>
                                                <Form.Item
                                                    name="trigger"
                                                    label="Trigger"
                                                    rules={[yupSync("trigger")]}
                                                >
                                                    <Select
                                                        placeholder="Pilih Trigger"
                                                        options={
                                                            TriggerData?.data
                                                                .data
                                                        }
                                                        optionFilterProp="label"
                                                        virtual
                                                    />
                                                </Form.Item>
                                            </Col>
                                        </Row>

                                        <Form.Item
                                            name="send_via"
                                            label="Kirim Via"
                                            rules={[yupSync("send_via")]}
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
                                            rules={[yupSync("to_id")]}
                                            extra="Jika di kosongkan maka notifikasi ini akan di kirim berdasarkan pengguna yang terkait dengan nama modul"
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
                                    <Col md={{ span: 14 }}>
                                        <Form.Item
                                            name="body"
                                            label={
                                                watchSendVia === "email"
                                                    ? "Deskripsi"
                                                    : "Keterangan"
                                            }
                                            rules={[yupSync("body")]}
                                        >
                                            <RichTextInput ref={inputBodyRef} />
                                        </Form.Item>
                                    </Col>
                                    {watchSendVia === "email" && (
                                        <Col md={{ span: 10 }}>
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
                                    <Col md={{ span: 14 }}>
                                        <Form.Item
                                            name="is_active"
                                            label="Status"
                                            rules={[yupSync("is_active")]}
                                            valuePropName="checked"
                                        >
                                            <Checkbox
                                                checked={isActiveValue}
                                                onChange={handleIsActiveChange}
                                            >
                                                {isActiveLabel}
                                            </Checkbox>
                                        </Form.Item>
                                    </Col>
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
