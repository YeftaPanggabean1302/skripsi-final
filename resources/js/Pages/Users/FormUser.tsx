import React from "react";
import { Button, Row, Form, Space } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "../../Layouts/Main";
import { TFormUser, TDataUser } from "../../Modules/User";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import { Route, EndpointRoute } from "../../Enums/Route";
import ControlledSelectInput from "../../Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledCheckboxInput from "../../Components/Form/ControlledInputs/ControlledCheckboxInput";
import { SelectOption } from "../../Components/Form/Inputs/SelectInput";
import { useLoading } from "../../Modules/Common";
import { TDataRole } from "../../Modules/Role";
import { useServerError, setServerError } from "../../Utils/error";
import ContainerForm from "../../Components/Form/Components/Container";

const schema: yup.SchemaOf<TFormUser> = yup.object().shape({
    email: yup.string().required("Field Email wajib diisi"),
    username: yup.string().required("Field Username wajib diisi"),
    name: yup.string().required("Field Nama wajib diisi"),
    roleId: yup.number().required("Field Role wajib diisi"),
    division: yup.string().nullable(),
    phone_numbers: yup.string().nullable(),
    whatsapp_number: yup.string().nullable(),
    isActive: yup.boolean(),
});

type TPropsUser = {
    data: TDataUser;
    roles: TDataRole[];
    id: string;
    isUpdate: boolean;
};

const FormUser = (props: TPropsUser): JSX.Element => {
    const { data, id, roles, isUpdate = false } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [usernameOptions, setUsernameOptions] = React.useState([]);
    const [createMore, setCreateMore] = React.useState(false);
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
        setValue,
        getValues,
    } = useForm<TFormUser>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            ...data,
            roleId: data?.role?.id,
            isActive: data?.is_active,
        },
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        if (isUpdate) {
            return Inertia.put(`${EndpointRoute.UpdateUser}/${id}`, data, {
                onFinish: (data) => {
                    setIsLoading(false);
                    setCreateMore(false);
                },
            });
        }

        return Inertia.post(
            `${
                EndpointRoute.CreateUser + createMore
                    ? "?createmore=" + createMore
                    : ""
            }`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                    setCreateMore(false);
                },
            },
        );
    });

    const roleOptions = React.useMemo<SelectOption[]>(() => {
        return roles.map((role) => {
            return {
                value: role.id,
                label: role.name,
            };
        });
    }, []);

    // Handle Server Validation Errors
    useServerError((error) => {
        form.setFieldsValue(getValues());
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(Route.User);
    };

    // khusus create
    const onLdapChange = (value: string) => {
        if (value.length < 3) {
            return;
        }

        clearErrors();
        setIsLoading(true);
        fetch(`${Route.LdapGetUser}/${value}`, {
            method: "GET",
        })
            .then((response) => response.json())
            .then((data) => {
                if (data) {
                    setValue("username", value);
                    setValue("name", data.name);
                    setValue("email", data.email);
                    setValue("division", data.division);
                    setValue("phone_numbers", data.phone_numbers);
                    setValue("whatsapp_number", data.whatsapp_number);
                    form.setFieldsValue(getValues());
                }
                setIsLoading(false);
            });
    };

    // khusus create
    const onLdapSearch = (value: string) => {
        if (value.length < 1) {
            return;
        }

        setIsLoading(true);
        fetch(`${Route.LdapFindUser}/${value}?limit=10`, {
            method: "GET",
        })
            .then((response) => response.json())
            .then((data) => {
                setIsLoading(false);
                setUsernameOptions(data);
            });
    };

    const createMoreHandler = () => {
        setCreateMore(true);
        onSubmit();
    };

    return (
        <>
            <Main
                title={`${isUpdate ? "Edit" : "Tambah"} Pengguna`}
                breadcrumbs={[
                    { label: "Data Pengguna", href: null },
                    { label: "Daftar Pengguna", href: `${Route.User}` },
                    {
                        label: `${isUpdate ? "Edit" : "Tambah"} Pengguna`,
                        href: `${
                            isUpdate
                                ? `${Route.UpdateUser}/${id}`
                                : Route.CreateUser
                        }`,
                    },
                ]}
            >
                <ContainerForm
                    title={(isUpdate ? `Edit` : `Tambah`) + ` Pengguna`}
                >
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        {isUpdate ? (
                            <ControlledTextInput
                                readOnly
                                control={control}
                                name="username"
                                label="Username"
                                placeholder=""
                                disabled={isLoading}
                            />
                        ) : (
                            <ControlledSelectInput
                                showSearch
                                name="username"
                                label="Username"
                                placeholder="Masukkan Username"
                                optionFilterProp="children"
                                onChange={onLdapChange}
                                onSearch={onLdapSearch}
                                control={control}
                                options={usernameOptions}
                            />
                        )}

                        <ControlledTextInput
                            readOnly
                            control={control}
                            name="name"
                            label="Name"
                            placeholder="Nama otomatis terisi"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            readOnly
                            control={control}
                            name="email"
                            label="Email"
                            placeholder="Email otomatis terisi"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            readOnly
                            control={control}
                            name="division"
                            label="Divisi"
                            placeholder="Divisi otomatis terisi"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            readOnly
                            control={control}
                            name="phone_numbers"
                            label="Nomor Telepon"
                            placeholder="Nomor telepon otomatis terisi"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="whatsapp_number"
                            label="Nomor Whatsapp"
                            placeholder="Nomor whatsapp yang aktif"
                            disabled={isLoading}
                        />

                        <ControlledSelectInput
                            name="roleId"
                            label="Role"
                            control={control}
                            placeholder="Pilih Role"
                            options={roleOptions}
                            disabled={isLoading}
                            {...(isUpdate && data?.role
                                ? {
                                      value: data.role.id,
                                      defaultValue: data.role.id,
                                  }
                                : {})}
                        />

                        <ControlledCheckboxInput
                            name="isActive"
                            label="Is Active"
                            control={control}
                            disabled={isLoading}
                        />

                        <Row justify="start">
                            <Space>
                                {!isUpdate && (
                                    <Button
                                        onClick={createMoreHandler}
                                        className="btn-outline"
                                        htmlType="button"
                                        disabled={!isValid || isLoading}
                                    >
                                        Tambahkan Data Lain
                                    </Button>
                                )}
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid || isLoading}
                                >
                                    {isUpdate ? "Ubah" : "Simpan"}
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
