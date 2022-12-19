import React from "react";
import { Button, Row, Form, Space, Input, InputNumber, Typography } from "antd";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import { Route, EndpointRoute } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { useServerError, setServerError } from "@/Utils/error";
import ContainerForm from "@/Components/Form/Components/Container";
import { TFormHeadcounts, TPropsHeadcount } from "@/Modules/Headcount";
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

const CreatePage = ({ data }: TPropsHeadcount) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (payload) => {
        setIsLoading(true);
        Inertia.put(
            `${EndpointRoute.UpdateHeadcount}/${data.data.id}`,
            payload,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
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
        Inertia.visit(`${Route.Headcounts}/${data.data.id}`);
    };

    return (
        <>
            <Main title="Edit Headcount">
                <MainContent
                    breadcrumbs={[
                        { label: "Master Data", href: null },
                        { label: "Daftar Headcount", href: Route.Headcounts },
                        { label: "Edit Headcount", href: null },
                    ]}
                >
                    <ContainerForm title="Edit Headcount">
                        <Form
                            form={form}
                            labelAlign="left"
                            colon={false}
                            onFinish={onSubmit}
                            initialValues={{
                                headcount_load: data.data.name,
                                available_budget: data.data.budget,
                                year: data.data.year,
                            }}
                            layout="vertical"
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
                                    disabled
                                />
                            </Form.Item>
                            <Form.Item
                                rules={[yupSync("available_budget")]}
                                label="Jumlah Anggaran"
                                name="available_budget"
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
                                        loading={isLoading}
                                    >
                                        Ubah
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
