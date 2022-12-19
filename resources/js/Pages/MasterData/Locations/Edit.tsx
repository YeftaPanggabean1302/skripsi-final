import React from "react";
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
import { TFormLocation, TPropsLocation } from "@/Modules/Locations";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TFormLocation> = yup.object().shape({
    village: yup.string().required("Field desa wajib diisi"),
    province: yup.string().required("Field Provinsi wajib diisi"),
    city: yup.string().required("Field Kota wajib diisi"),
    district: yup.string().required("Field Kecamatan wajib diisi"),
    postal_code: yup.string().required("Field Kode Pos wajib diisi"),
    region: yup.string().required("Field Region wajib diisi"),
});

const EditPage = ({ data, region_options }: TPropsLocation) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const { handleSubmit, control, setError, clearErrors } =
        useForm<TFormLocation>({
            mode: "onChange",
            resolver: yupResolver(schema),
            defaultValues: {
                village: data.village,
                province: data.province,
                city: data.city,
                district: data.district,
                postal_code: data.postal_code,
                region: data.region,
            },
        });

    const onSubmit = handleSubmit((formData) => {
        clearErrors();
        setIsLoading(true);
        Inertia.put(`${EndpointRoute.UpdateLocation}/${data.id}`, formData, {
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
        Inertia.replace(Route.Locations);
    };

    return (
        <>
            <Main title="Edit Wilayah">
                <MainContent
                    breadcrumbs={[
                        { label: "Master Data", href: null },
                        { label: "Daftar Wilayah", href: Route.Locations },
                        {
                            label: "Edit Wilayah",
                            href: `${Route.UpdateLocation}/${data.id}`,
                        },
                    ]}
                >
                    <ContainerForm title="Edit Wilayah">
                        <Form
                            form={form}
                            labelCol={{ span: 3 }}
                            labelAlign="left"
                            colon={false}
                            style={{ width: "100%" }}
                            onFinish={onSubmit}
                            layout="vertical"
                            disabled={isLoading}
                        >
                            <ControlledTextInput
                                control={control}
                                name="village"
                                label="Desa"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan desa"
                                initialValue={data.village}
                            />

                            <ControlledTextInput
                                control={control}
                                name="district"
                                label="Kecamatan"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Kecamatan"
                                initialValue={data.district}
                            />

                            <ControlledTextInput
                                control={control}
                                name="city"
                                label="Kota"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Kota"
                                initialValue={data.city}
                            />

                            <ControlledTextInput
                                control={control}
                                name="province"
                                label="Provinsi"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Provinsi"
                                initialValue={data.province}
                            />

                            <ControlledSelectInput
                                control={control}
                                name="region"
                                label="Region"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Provinsi"
                                options={region_options}
                            />

                            <ControlledTextInput
                                control={control}
                                name="postal_code"
                                label="Kode Pos"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukkan Kode Pos"
                                type="number"
                                initialValue={data.postal_code}
                            />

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

export default EditPage;
