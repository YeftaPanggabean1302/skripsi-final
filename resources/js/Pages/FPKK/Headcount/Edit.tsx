import { Inertia } from "@inertiajs/inertia";
import { Button, Form, Input, InputNumber, Row, Space, Typography } from "antd";
import React from "react";
import * as yup from "yup";

import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { anyComma, each3Digits } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

// TODO change type and add validation
const schema: yup.SchemaOf<any> = yup.object().shape({});

const EditHeadcountPage = (props) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const allocatedBudget = 100_000_000;
    const watchAvailableBudget = Form.useWatch("available_budget", form);

    const onSubmit = (data) => {
        setIsLoading(true);
        // TOOD change endpoint
        Inertia.post(EndpointRoute.CreateSector, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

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

    const handleCancel = () => {
        Inertia.replace(`${Route.FPKK}/${props?.id}`);
    };

    return (
        <>
            <Main title="Formulir Persetujuan Kegiatan Kesekretariatan">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar FPKK", href: Route.FPKK },
                        {
                            label: "Detail FPKK",
                            href: `${Route.FPKK}/${props?.id}`,
                        },
                        { label: "Edit Headcount", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        labelAlign="left"
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                        disabled={isLoading}
                    >
                        <ZenContainer title="Edit Headcount">
                            <Form.Item name="fpkk_id" hidden initialValue="1">
                                <Input />
                            </Form.Item>
                            <Form.Item
                                name="headcount_load"
                                label="Beban Headcount"
                            >
                                <Input placeholder="DSP (310) - Beban Bina Lingkungan (509030107)" />
                            </Form.Item>
                            <Form.Item
                                name="available_budget"
                                label="Jumlah (Rp)"
                            >
                                <InputNumber
                                    max={String(allocatedBudget)}
                                    formatter={(value) =>
                                        value?.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        value?.replace(anyComma, "")
                                    }
                                    style={{ width: "100%" }}
                                    prefix={
                                        <Typography.Text
                                            style={{ marginRight: "-4px" }}
                                        >
                                            Rp
                                        </Typography.Text>
                                    }
                                    placeholder="8,950,081,192.00"
                                />
                            </Form.Item>

                            <Form.Item label="Terpakai">
                                <InputNumber
                                    prefix={
                                        <Typography.Text
                                            style={{ marginRight: "-4px" }}
                                        >
                                            Rp
                                        </Typography.Text>
                                    }
                                    value={String(allocatedBudget)}
                                    formatter={(value) =>
                                        value?.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        value?.replace(anyComma, "")
                                    }
                                    style={{ width: "100%" }}
                                    readOnly
                                />
                            </Form.Item>
                            <Form.Item label="Sisa">
                                <InputNumber
                                    prefix={
                                        <Typography.Text
                                            style={{ marginRight: "-4px" }}
                                        >
                                            Rp
                                        </Typography.Text>
                                    }
                                    value={String(
                                        allocatedBudget -
                                            (Number(watchAvailableBudget) || 0),
                                    )}
                                    formatter={(value) =>
                                        value?.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        value?.replace(anyComma, "")
                                    }
                                    style={{ width: "100%" }}
                                    readOnly
                                />
                            </Form.Item>
                            <Row justify="start">
                                <Space>
                                    <Button onClick={handleCancel}>
                                        Batal
                                    </Button>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        loading={isLoading}
                                    >
                                        Simpan
                                    </Button>
                                </Space>
                            </Row>
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default EditHeadcountPage;
