import React from "react";
import {
    Button,
    Row,
    Form,
    Space,
    Input,
    Select,
    Checkbox,
    InputNumber,
} from "antd";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import { Route, EndpointRoute } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { useServerFormError } from "@/Utils/error";
import ContainerForm from "@/Components/Form/Components/Container";
import { TFormSectors } from "@/Modules/Sectors";
import { createYupSync, each3Digits, anyComma } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import { getRangeYears } from "@/Utils/Date";

const schema: yup.SchemaOf<TFormSectors> = yup.object().shape({
    name: yup.string().required("Field nama wajib diisi"),
    description: yup.string().required("Field keterangan wajib diisi"),
    year: yup.number().required("Field tahun wajib diisi"),
    budget_amount: yup
        .number()
        .nullable()
        .required("Field anggaran wajib diisi"),
    is_active: yup.boolean().default(false),
});

const yupSync = createYupSync(schema);

const CreatePage = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateSector, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleCancel = () => {
        Inertia.replace(Route.Sectors);
    };

    return (
        <>
            <Main title="Tambah Sektor">
                <MainContent
                    breadcrumbs={[
                        { label: "Master Data", href: null },
                        { label: "Daftar Sektor", href: Route.Sectors },
                        { label: "Tambah Sektor", href: Route.CreateSector },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        onFinish={onSubmit}
                        disabled={isLoading}
                        layout="vertical"
                        initialValues={{ is_active: true }}
                    >
                        <ZenContainer title="Tambah Sektor">
                            <Form.Item
                                name="name"
                                label="Nama Sektor"
                                rules={[yupSync("name")]}
                            >
                                <Input placeholder="Masukan Nama Sektor" />
                            </Form.Item>

                            <Form.Item
                                name="description"
                                label="Keterangan"
                                rules={[yupSync("description")]}
                            >
                                <Input placeholder="Masukan Keterangan" />
                            </Form.Item>

                            <Form.Item
                                name="year"
                                label="Tahun"
                                rules={[yupSync("year")]}
                            >
                                <Select
                                    showSearch
                                    placeholder="Pilih Tahun"
                                    optionFilterProp="children"
                                    options={getRangeYears(
                                        2020,
                                        new Date().getFullYear(),
                                    )}
                                />
                            </Form.Item>

                            <Form.Item
                                name="budget_amount"
                                label="Anggaran"
                                rules={[yupSync("budget_amount")]}
                            >
                                <InputNumber
                                    placeholder="Jumlah Anggaran"
                                    style={{ width: "100%" }}
                                    formatter={(value) =>
                                        `${value}`?.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        value?.replace(anyComma, "")
                                    }
                                />
                            </Form.Item>

                            <Form.Item
                                name="is_active"
                                rules={[yupSync("is_active")]}
                                valuePropName="checked"
                            >
                                <Checkbox>Aktif</Checkbox>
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
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default CreatePage;
