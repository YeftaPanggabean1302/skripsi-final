import React from "react";
import { Button, Row, Form, Space, Input, Select, InputNumber } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "../../../Layouts/Main";
import ControlledTextInput from "../../../Components/Form/ControlledInputs/ControlledTextInput";
import { Route, EndpointRoute } from "../../../Enums/Route";
import { useLoading } from "../../../Modules/Common";
import { useServerError, setServerError } from "../../../Utils/error";
import ContainerForm from "../../../Components/Form/Components/Container";
import { TFormHeadcounts, TPropsHeadcount } from "../../../Modules/Headcount";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledCheckboxInput from "../../../Components/Form/ControlledInputs/ControlledCheckboxInput";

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

const schema: yup.SchemaOf<TFormHeadcounts> = yup.object().shape({
    headcount_load: yup.string().required("Field headcount_load wajib diisi"),
    year: yup.number().required("Field year wajib diisi"),
    available_budget: yup
        .number()
        .required("Field available_budget wajib diisi"),
});

const CreatePage = ({ data }: TPropsHeadcount) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const { id: HeadcountId } = data;

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.put(`${EndpointRoute.UpdateHeadcount}/${HeadcountId}`, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleCancel = () => {
        Inertia.visit(`${Route.Headcounts}/${HeadcountId}`);
    };

    return (
        <>
            <Main
                title="Edit Headcount"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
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
                        layout="vertical"
                    >
                        <Form.Item label="Nama Headcount" name="headcount_load">
                            <Input placeholder="Masukkan Nama Headcount" />
                        </Form.Item>
                        <Form.Item label="Pilih Tahun" name="year">
                            <InputNumber
                                style={{ width: "100%" }}
                                placeholder="Masukkan tahun"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Jumlah Anggaran"
                            name="available_budget"
                        >
                            <InputNumber
                                style={{ width: "100%" }}
                                formatter={(value) =>
                                    `${value}`.replace(
                                        /\B(?=(\d{3})+(?!\d))/g,
                                        ",",
                                    )
                                }
                                parser={(value) =>
                                    `${value}`.replace(/\$\s?|(,*)/g, "")
                                }
                                prefix="Rp"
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
            </Main>
        </>
    );
};

export default CreatePage;
