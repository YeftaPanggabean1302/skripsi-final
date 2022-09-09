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
import { TFormStakeholder } from "../../../Modules/Stakeholders";

const schema: yup.SchemaOf<TFormStakeholder> = yup.object().shape({
    full_name: yup.string().required("Field nama lengkap wajib diisi"),
    title: yup.string().required("Field title wajib diisi"),
    departement: yup.string().required("Field jabatan wajib diisi"),
    scr: yup.string().required("Field SCR wajib diisi"),
    institution: yup.string(),
    directorate: yup.string(),
    address: yup.string().required("Field alamat wajib diisi"),
    scr_division: yup.string().required("Field devisi SCR wajib diisi"),
    stakeholder_group: yup
        .string()
        .required("Field group stakeholder wajib diisi"),
    proposer: yup.string().required("Field cp stakeholder wajib diisi"),
    phone1: yup.string().required("Field phone wajib diisi"),
    phone2: yup.string(),
    phone3: yup.string(),
    phone4: yup.string(),
    mobile: yup.string().required("Field mobile wajib diisi"),
    fax1: yup.string(),
    fax2: yup.string(),
    email1: yup.string().email().required("Field email wajib diisi"),
    email2: yup.string().email(),
    email3: yup.string().email(),
    email4: yup.string().email(),
});

const CreatePage = (props: any) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TFormStakeholder>({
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

    return (
        <>
            <Main
                title="Tambah Stakeholder"
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Tambah", href: Route.CreateStakeholder },
                ]}
            >
                <ContainerForm title="Tambah Stakeholder">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <Row justify="start">
                            <Space>
                                {
                                    <Button
                                        onClick={createMoreHandler}
                                        type="primary"
                                        htmlType="button"
                                        disabled={!isValid || isLoading}
                                    >
                                        Tambahkan Data Lain
                                    </Button>
                                }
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
