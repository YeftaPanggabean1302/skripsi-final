import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

import ContainerForm from "@/Components/Form/Components/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import FileInfo from "@/Components/Text/FileInfo";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { TFormSectors } from "@/Modules/Sectors";
import { setServerError, useServerError } from "@/Utils/error";

// TODO change type and add validation
const schema: yup.SchemaOf<any> = yup.object().shape({});

const CreateHeadcountPage = (props) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
        // TODO cahnge type
    } = useForm<any>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        clearErrors();
        setIsLoading(true);
        // TOOD change endpoint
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
        Inertia.replace(`${Route.FPKK}/${props?.id}`);
    };

    return (
        <>
            <Main
                title="Formulir Persetujan Kegiatan Kesekretariatan"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar FPKK", href: Route.FPKK },
                    { label: "Tambah FPKK", href: Route.CreateFPKK },
                    // TODO change routing
                    { label: "Tambah Headcount", href: Route.CreateFPKK },
                ]}
            >
                <ContainerForm title="Tambah Headcount">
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
                            name="headcount_burden"
                            label="Beban Headcount"
                            labelCol={{ xs: 24 }}
                            placeholder="DSP (310) - Beban Bina Lingkungan (509030107)"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="total"
                            label="Jumlah (Rp)"
                            labelCol={{ xs: 24 }}
                            placeholder="8,950,081,192.00"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="used"
                            label="Terpakai"
                            labelCol={{ xs: 24 }}
                            placeholder="Rp. 350,000,000.00"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="remainder"
                            label="Sisa"
                            labelCol={{ xs: 24 }}
                            placeholder="Rp. 8,600,081,192.00"
                            disabled={isLoading}
                        />

                        <Row justify="start">
                            <Space>
                                <Button onClick={handleCancel}>Batal</Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid || isLoading}
                                >
                                    Simpan
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </ContainerForm>
            </Main>
        </>
    );
};

export default CreateHeadcountPage;
