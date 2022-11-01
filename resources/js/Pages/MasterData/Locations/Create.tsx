import React, { useEffect } from "react";
import { Button, Row, Form, Space, Input } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { Route, EndpointRoute } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { useServerError, setServerError } from "@/Utils/error";
import ContainerForm from "@/Components/Form/Components/Container";
import { TFormLocation } from "@/Modules/Locations";

const schema: yup.SchemaOf<TFormLocation> = yup.object().shape({
    village: yup.string().required("Field desa wajib diisi"),
    province: yup.string().required("Field Provinsi wajib diisi"),
    city: yup.string().required("Field Kota wajib diisi"),
    district: yup.string().required("Field Kecamatan wajib diisi"),
    postal_code: yup.string().required("Field Kode Pos wajib diisi"),
});

const CreatePage = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const [numberOfCreatedMore, setNumberOfCreatedMore] = React.useState(0);

    const {
        handleSubmit,
        control,
        setError,
        reset,
        setValue,
        formState: { isValid },
        clearErrors,
    } = useForm<TFormLocation>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });
    const createMoreHandler = handleSubmit((data) => {
        clearErrors();
        setIsLoading(true);
        let createMore = true;
        Inertia.post(
            `${
                EndpointRoute.CreateUser + createMore
                    ? "?createmore=" + createMore
                    : ""
            }`,
            data,
            {
                onSuccess: () => {
                    setNumberOfCreatedMore(() => numberOfCreatedMore + 1);
                    form.resetFields();
                    reset();
                },
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });
    const onSubmit = handleSubmit((data) => {
        clearErrors();
        setIsLoading(true);
        let createMore = false;
        Inertia.post(
            `${
                EndpointRoute.CreateUser + createMore
                    ? "?createmore=" + createMore
                    : ""
            }`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(Route.Locations);
    };

    useEffect(() => {
        form.resetFields();
        reset();
    }, [numberOfCreatedMore]);

    return (
        <>
            <Main
                title="Tambah Wilayah"
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Wilayah", href: Route.Locations },
                    { label: "Tambah Wilayah", href: Route.CreateLocation },
                ]}
            >
                <ContainerForm title="Tambah Wilayah">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        name="form"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <ControlledTextInput
                            control={control}
                            name="village"
                            label="Desa"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Desa"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="district"
                            label="Kecamatan"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Kecamatan"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="city"
                            label="Kota"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Kota"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="province"
                            label="Provinsi"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Provinsi"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="postal_code"
                            label="Kode Pos"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Kode Pos"
                            disabled={isLoading}
                            type="number"
                        />

                        <Row justify="start">
                            <Space>
                                <Button
                                    onClick={createMoreHandler}
                                    type="primary"
                                    htmlType="button"
                                    disabled={!isValid || isLoading}
                                >
                                    Tambahkan Data Lain
                                </Button>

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
