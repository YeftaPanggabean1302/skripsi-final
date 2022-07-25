import React from "react";
import { Button, Row, Form, Space, Checkbox } from "antd";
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
import { CheckboxChangeEvent } from "antd/lib/checkbox";

const schema: yup.SchemaOf<TFormUser> = yup.object().shape({
    email: yup.string().required("Field Email wajib diisi"),
    username: yup.string().required("Field Username wajib diisi"),
    name: yup.string().required("Field Nama wajib diisi"),
    roleId: yup.number().required("Field Role wajib diisi"),
    division: yup.string(),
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
            roleId: data?.role.id,
            isActive: false,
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
                        setCreateMore(false);
                    },
                }
            );
        }
        
        return Inertia.post(`${EndpointRoute.CreateUser + createMore ? '?createmore=true' : ''}` , data, {
            onFinish: () => {
                setIsLoading(false);
                setCreateMore(false);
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
        console.log(getValues());
        setValue("roleId", 0);
        form.setFieldsValue(getValues());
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

    const onChangeRemberMe = (e: CheckboxChangeEvent) => {
        setValue("isActive", e.target.checked);
    };

    const createMoreHandler = () => {
        setCreateMore(true);
        onSubmit();
    }
    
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
                        <Checkbox
                            disabled={isLoading}
                            onChange={onChangeRemberMe}
                            name="remember"
                            style={{marginBottom: '1rem'}}
                        >
                                Is Active
                        </Checkbox>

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
                                    {isUpdate ? 'Ubah' : 'Tambahkan'}
                                </Button>
                                {!isUpdate && <Button
                                    onClick={createMoreHandler}
                                    type="primary"
                                    htmlType="button"
                                    disabled={!isValid || isLoading}
                                >
                                    Tambahkan Data Lain
                                </Button>}
                            </Space>
                        </Row>
                    </Form>
                </Row>
            </Main>
        </>
    );
};

export default FormUser;
