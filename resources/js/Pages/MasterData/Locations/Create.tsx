import React, { useEffect } from "react";
import { Button, Row, Form, Space } from "antd";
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
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import MainContent from "@/Components/Container/MainContent";

interface IProps {
    region_options: SelectOption[];
}

const schema: yup.SchemaOf<TFormLocation> = yup.object().shape({
    village: yup.string().required("Field desa wajib diisi"),
    province: yup.string().required("Field Provinsi wajib diisi"),
    city: yup.string().required("Field Kota wajib diisi"),
    district: yup.string().required("Field Kecamatan wajib diisi"),
    postal_code: yup.string().required("Field Kode Pos wajib diisi"),
    region: yup.string().required("Field Region wajib diisi"),
});

const CreatePage = (props: IProps) => {
    const { isLoading: isAddMoreLoading, setIsLoading: setIsAddMoreLoading } =
        useLoading();
    const { isLoading: isAddLoading, setIsLoading: setIsAddLoading } =
        useLoading();
    const [form] = Form.useForm();

    const [numberOfCreatedMore, setNumberOfCreatedMore] = React.useState(0);

    const { handleSubmit, control, setError, reset, clearErrors } =
        useForm<TFormLocation>({
            mode: "onChange",
            resolver: yupResolver(schema),
        });
    const createMoreHandler = handleSubmit((data) => {
        clearErrors();
        setIsAddMoreLoading(true);
        const createMore = true;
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
                    setIsAddMoreLoading(false);
                },
            },
        );
    });
    const onSubmit = handleSubmit((data) => {
        clearErrors();
        setIsAddLoading(true);
        const createMore = false;
        Inertia.post(
            `${
                EndpointRoute.CreateUser + createMore
                    ? "?createmore=" + createMore
                    : ""
            }`,
            data,
            {
                onFinish: () => {
                    setIsAddLoading(false);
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
            <Main title="Tambah Wilayah">
                <MainContent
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
                            disabled={isAddMoreLoading || isAddLoading}
                        >
                            <ControlledTextInput
                                control={control}
                                name="village"
                                label="Desa"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Desa"
                            />

                            <ControlledTextInput
                                control={control}
                                name="district"
                                label="Kecamatan"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Kecamatan"
                            />

                            <ControlledTextInput
                                control={control}
                                name="city"
                                label="Kota"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Kota"
                            />

                            <ControlledTextInput
                                control={control}
                                name="province"
                                label="Provinsi"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Provinsi"
                            />

                            <ControlledSelectInput
                                control={control}
                                name="region"
                                label="Region"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Provinsi"
                                options={props.region_options}
                            />

                            <ControlledTextInput
                                control={control}
                                name="postal_code"
                                label="Kode Pos"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Kode Pos"
                                type="number"
                            />

                            <Row justify="start">
                                <Space>
                                    <Button
                                        onClick={createMoreHandler}
                                        type="primary"
                                        htmlType="button"
                                        loading={isAddMoreLoading}
                                    >
                                        Tambahkan Data Lain
                                    </Button>

                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        loading={isAddLoading}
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
