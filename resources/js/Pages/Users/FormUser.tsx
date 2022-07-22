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

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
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
            onFinish: (data) => {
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

    const onChange = (value: string) => {
        console.log(`selected ${value}`);
    };

    const onSearch = (value: string) => {
        console.log('search:', value);
        if (value.length < 3) {
            return;
        }

        fetch(`${Route.LdapFindUser}/${value}`, {
            method: 'GET'
        })
            .then((response) => response.json())
            .then((data) => {
                console.log(data)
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
                            onChange={onChange}
                            onSearch={onSearch}
                            control={control}
                            options={roleOptions}
                            filterOption={(input, option) => (option!.children as unknown as string).toLowerCase().includes(input.toLowerCase())}
                        />

                        <ControlledTextInput
                            readOnly
                            control={control}
                            name="name"
                            label="Name"
                            placeholder="Autocomplete Nama"
                        />

                        <ControlledTextInput
                            readOnly
                            control={control}
                            name="email"
                            label="Email"
                            placeholder="Autocomplete Email"
                        />

                        <ControlledTextInput
                            readOnly
                            control={control}
                            name="division"
                            label="Divisi"
                            placeholder="Autocomplete Divisi"
                        />

                        <ControlledSelectInput
                            name="roleId"
                            label="Role"
                            control={control}
                            placeholder="Pilih Role"
                            options={roleOptions}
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
