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
import { SelectOption } from "../../Components/Form/Inputs/SelectInput";
import { useLoading } from "../../Modules/Common";
import { TDataRole } from "../../Modules/Role";
import { useServerError, setServerError } from "../../Utils/error";

const schema: yup.SchemaOf<TFormUser> = yup.object().shape({
    email: yup.string().required("Field Email wajib diisi"),
    username: yup.string().required("Field Username wajib diisi"),
    name: yup.string().required("Field Nama wajib diisi"),
    roleId: yup.number().required("Field Role wajib diisi"),
    division: yup.string()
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
            roleId: data?.role.id,
        },
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        if (isUpdate) {
            return Inertia.post(
                `${EndpointRoute.UpdateUser}/${id}`,
                data,
                {
                    onFinish: (data) => {
                        setIsLoading(false);
                    },
                }
            );
        }
        return Inertia.post(EndpointRoute.CreateUser, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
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
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(Route.User);
    };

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
                    console.log(getValues());
                    form.setFieldsValue(getValues());
                }
                setIsLoading(false);
            });
    };

    const onLdapSearch = (value: string) => {
        if (value.length < 3) {
            return;
        }

        setIsLoading(true);
        fetch(`${Route.LdapFindUser}/${value}`, {
            method: "GET",
        })
            .then((response) => response.json())
            .then((data) => {
                setIsLoading(false);
                setUsernameOptions(data);
            });
    };

    return (
        <>
            <Main
                title={`${isUpdate ? "Perbarui" : "Tambah"} Pengguna`}
                breadcrumbs={[
                    { label: "Users", href: `${Route.User}` },
                    {
                        label: isUpdate ? "Perbarui" : "Tambah",
                        href: `${Route.CreateUser}`,
                    },
                ]}
            >
                <Row className="detail-card" style={{ marginTop: 16 }}>
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                    >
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

                        <ControlledSelectInput
                            name="roleId"
                            label="Role"
                            control={control}
                            placeholder="Pilih Role"
                            options={roleOptions}
                            disabled={isLoading}
                        />

                        <Row justify="end">
                            <Space>
                                <Button type="ghost" onClick={handleCancel}>
                                    Batalkan
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid || isLoading}
                                >
                                    Tambahkan
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </Row>
            </Main>
        </>
    );
};

export default FormUser;
