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
import { TFormSectors, TPropsSector } from "@/Modules/Sectors";
import { createYupSync, MoneyFormatter } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";

const DummyYears = [
    {
        label: "2020",
        value: 2020,
    },
    {
        label: "2021",
        value: 2021,
    },
    {
        label: "2022",
        value: 2022,
    },
];

const schema: yup.SchemaOf<TFormSectors> = yup.object().shape({
    name: yup.string().required("Field nama wajib diisi"),
    description: yup.string().required("Field keterangan wajib diisi"),
    year: yup.number().required("Field tahun wajib diisi"),
    budget_amount: yup
        .number()
        .nullable()
        .required("Field anggaran wajib diisi"),
    is_active: yup.boolean(),
});

const yupSync = createYupSync(schema);

const CreatePage = ({ data }: TPropsSector) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const { id: sectorId } = data;

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.put(`${EndpointRoute.UpdateSector}/${sectorId}`, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleCancel = () => {
        Inertia.visit(`${Route.Sectors}/${sectorId}`);
    };

    return (
        <>
            <Main title="Edit Sektor">
                <MainContent
                    breadcrumbs={[
                        { label: "Master Data", href: null },
                        { label: "Daftar Sektor", href: Route.Sectors },
                        {
                            label: "Edit Sektor",
                            href: `${Route.UpdateSector}/${sectorId}`,
                        },
                    ]}
                >
                    <ContainerForm title="Edit Sektor">
                        <Form
                            form={form}
                            labelAlign="left"
                            colon={false}
                            style={{ width: "100%" }}
                            onFinish={onSubmit}
                            layout="vertical"
                            initialValues={{
                                name: data.name,
                                description: data.description,
                                year: data.year,
                                budget_amount: data.budget_amount,
                                is_active: data.is_active,
                            }}
                        >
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
                                    options={DummyYears}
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
                                        MoneyFormatter.format(
                                            parseInt(`${value}`),
                                        )
                                    }
                                    parser={(value) =>
                                        value?.replaceAll(".", "")
                                    }
                                />
                            </Form.Item>

                            <Form.Item
                                name="is_active"
                                rules={[yupSync("is_active")]}
                                valuePropName="checked"
                            >
                                <Checkbox>Status</Checkbox>
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        disabled={isLoading}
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
