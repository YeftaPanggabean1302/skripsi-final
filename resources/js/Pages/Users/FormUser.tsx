import React from "react";
import { Button, Typography, Input, Row, Form, Space } from "antd";
import { Main } from "../../Layouts/Main";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import { TFormUser, TDataUser } from "../../Modules/User";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import { Inertia } from "@inertiajs/inertia";
import { Route, EndpointRoute } from "../../Enums/Route";
import ControlledPasswordInput from "../../Components/Form/ControlledInputs/ControlledPasswordInput";
import ControlledSelectInput from "../../Components/Form/ControlledInputs/ControlledSelectInput";
import { SelectOption } from "../../Components/Form/Inputs/SelectInput";
import { notifySuccess, setServerError } from "../../Utils/utils";
import { ErrorType, SuccessType, useLoading } from "../../Modules/Common";
import { TDataRole } from "../../Modules/Role";
import { usePage } from "@inertiajs/inertia-react";

const { Title } = Typography;

const schema: yup.SchemaOf<TFormUser> = yup.object().shape({
    email: yup.string().required("Field Email wajib diisi"),
    password: yup.string().optional(),
    name: yup.string().required("Field Nama wajib diisi"),
    roleId: yup.number().required("Field Role wajib diisi"),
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
            var dataUpdate = {};
            if (!data.password) {
                dataUpdate = {
                    email: data.email,
                    password: data.password,
                    name: data.name,
                    roleId: data.roleId,
                };
            } else {
                dataUpdate = data;
            }

            return Inertia.post(
                `${EndpointRoute.UpdateUser}/${id}`,
                dataUpdate,
                {
                    onSuccess: (success) => {
                        setIsLoading(false);
                    },

                    onError: (data) => {
                        setIsLoading(false);
                    },
                }
            );
        }
        return Inertia.post(EndpointRoute.CreateUser, data, {
            onSuccess: (success) => {
                setIsLoading(false);
                const message = (success.props.success as SuccessType)?.message;
                notifySuccess(message);
            },
            onError: (data) => {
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

    const error = usePage().props.error as ErrorType;
    React.useEffect(() => {
        setServerError(error, setError);
    }, [error]);

    return (
        <Main
            title={`${isUpdate ? "Update" : "Create"}`}
            breadcrumbs={[
                { label: "Users", href: `${Route.User}` },
                {
                    label: isUpdate ? "Update" : "Create",
                    href: `${Route.CreateUser}`,
                },
            ]}
        >
            <Title level={2} className="brand-heading-style-1">
                {isUpdate ? "Update" : "Create"}
            </Title>
            <Row
                className="detail-card"
                style={{ marginTop: 16 }}
            >
                <Form
                    labelCol={{ span: 3 }}
                    labelAlign="left"
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={onSubmit}
                >
                    <ControlledTextInput
                        control={control}
                        name="name"
                        label="Name"
                        placeholder="Masukkan Nama"
                    />

                    <ControlledTextInput
                        control={control}
                        name="email"
                        label="Email"
                        placeholder="Masukkan Email"
                    />

                    <ControlledPasswordInput
                        label="Password"
                        name="password"
                        control={control}
                        placeholder="Masukkan Password"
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
                            <Button type="ghost">Cancel</Button>
                            <Button
                                type="primary"
                                htmlType="submit"
                                disabled={!isValid || isLoading}
                            >
                                Save
                            </Button>
                        </Space>
                    </Row>
                </Form>
            </Row>
        </Main>
    );
};

export default FormUser;
