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
import { TFormLocation, TPropsLocation } from "../../../Modules/Locations";

const schema: yup.SchemaOf<TFormLocation> = yup.object().shape({
    name: yup.string().required("Field name wajib diisi"),
    province: yup.string().required("Field Provinsi wajib diisi"),
    city: yup.string().required("Field Kota wajib diisi"),
    distinct: yup.string().required("Field Kecamatan wajib diisi"),
    postal_code: yup.string().required("Field Kode Pos wajib diisi"),
});

const FormUser = ({ data }: TPropsLocation) => {

    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TFormLocation>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            name: data.name,
            province: data.province,
            city: data.city,
            distinct: data.distinct,
            postal_code: data.postal_code,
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
            <Main
                title="Edit Wilayah"
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: 'Edit', href: Route.UpdateLocation },
                ]}
            >
                <ContainerForm title="Edit Wilayah" >
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >

                        <ControlledTextInput
                            control={control}
                            name="name"
                            label="Nama"
                            labelCol={{ xs: 24 }}
                            placeholder="Nama wilayah"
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
                            name="city"
                            label="Kota"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Kota"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="distinct"
                            label="Kecamatan"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Kecamatan"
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
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid || isLoading}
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

export default FormUser;
