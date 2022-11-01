import React from "react";
import { Button, Row, Form, Space } from "antd";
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
import { TFormSectors } from "../../../Modules/Sectors";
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

const schema: yup.SchemaOf<TFormSectors> = yup.object().shape({
    name: yup.string().required("Field nama wajib diisi"),
    description: yup.string().required("Field keterangan wajib diisi"),
    year: yup.number().required("Field tahun wajib diisi"),
    budget_amount: yup.number().required("Field anggaran wajib diisi"),
    is_active: yup.boolean().default(false),
});

const CreatePage = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TFormSectors>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        clearErrors();
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateSector, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(Route.Sectors);
    };

    return (
        <>
            <Main
                title="Tambah Sektor"
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Sektor", href: Route.Sectors },
                    { label: "Tambah Sektor", href: Route.CreateSector },
                ]}
            >
                <ContainerForm title="Tambah Sektor">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                    >
                        <ControlledTextInput
                            control={control}
                            name="name"
                            label="Nama Sektor"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Nama Sektor"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="description"
                            label="Keterangan"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Keterangan"
                            disabled={isLoading}
                        />

                        <ControlledSelectInput
                            showSearch
                            name="year"
                            label="Tahun"
                            placeholder="Pilih Tahun"
                            optionFilterProp="children"
                            control={control}
                            options={DummyYears}
                        />

                        <ControlledTextInput
                            control={control}
                            name="budget_amount"
                            label="Anggaran"
                            labelCol={{ xs: 24 }}
                            placeholder="Jumlah Anggaran"
                            disabled={isLoading}
                        />

                        <ControlledCheckboxInput
                            control={control}
                            name="is_active"
                            label="Status"
                        />

                        <Row justify="start">
                            <Space>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid || isLoading}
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
            </Main>
        </>
    );
};

export default CreatePage;
