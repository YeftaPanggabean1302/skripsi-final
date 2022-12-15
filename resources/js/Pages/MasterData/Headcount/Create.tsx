import React from "react";
import { Button, Form, Input, InputNumber, Row, Space, Typography } from "antd";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import ContainerForm from "@/Components/Form/Components/Container";
import { TFormHeadcounts } from "@/Modules/Headcount";
import { EndpointRoute, Route } from "@/Enums/Route";
import { anyComma, createYupSync, each3Digits } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TFormHeadcounts> = yup.object().shape({
    headcount_load: yup.string().required("Field nama headcount wajib diisi"),
    year: yup.number().required("Field tahun wajib diisi"),
    available_budget: yup
        .number()
        .moreThan(0, "Field jumlah anggaran tidak boleh kurang dari 0")
        .required("Field jumlah anggaran wajib diisi"),
});

const yupSync = createYupSync(schema);

const CreatePage = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateHeadcount, data, {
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
        Inertia.visit(Route.Headcounts);
    };

    return (
        <>
            <Main title="Tambah Headcount">
                <MainContent
                    breadcrumbs={[
                        { label: "Master Data", href: null },
                        { label: "Daftar Headcount", href: Route.Headcounts },
                        {
                            label: "Tambah Headcount",
                            href: Route.CreateHeadcount,
                        },
                    ]}
                >
                    <ContainerForm title="Tambah Headcount">
                        <Form
                            form={form}
                            labelAlign="left"
                            colon={false}
                            onFinish={onSubmit}
                            layout="vertical"
                            disabled={isLoading}
                        >
                            <Form.Item
                                rules={[yupSync("headcount_load")]}
                                label="Nama Headcount"
                                name="headcount_load"
                            >
                                <Input placeholder="Masukkan Nama Headcount" />
                            </Form.Item>
                            <Form.Item
                                rules={[yupSync("year")]}
                                label="Pilih Tahun"
                                name="year"
                            >
                                <InputNumber
                                    style={{ width: "100%" }}
                                    placeholder="Masukkan tahun"
                                />
                            </Form.Item>
                            <Form.Item
                                rules={[yupSync("available_budget")]}
                                label="Jumlah Anggaran"
                                name="available_budget"
                                required
                            >
                                <InputNumber
                                    style={{ width: "100%" }}
                                    formatter={(value) =>
                                        `${value}`.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        `${value}`.replace(anyComma, "")
                                    }
                                    prefix={
                                        <Typography.Text
                                            style={{ marginRight: "-4px" }}
                                        >
                                            Rp
                                        </Typography.Text>
                                    }
                                    placeholder="Masukkan Jumlah Anggaran"
                                />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        disabled={isLoading}
                                    >
                                        Simpan
                                    </Button>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Batalkan
                                    </Button>
                                </Space>
                            </Row>
                        </Form>
                    </ContainerForm>
                </MainContent>
            </Main>
        </>
    );
};

export default CreatePage;
