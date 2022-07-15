import React, { useState } from "react";
import { Button, Typography, Input, Row, Form, Space, Checkbox, Col } from "antd";
import { Main } from "../../Layouts/Main";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import { TFormRolePermission, TDataRole } from "../../Modules/Role";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import { Inertia } from "@inertiajs/inertia";
import { Route, EndpointRoute } from "../../Enums/Route";
import { camelToSanake, deleteArrayByValues, getInstersec, notifySuccess } from "../../Utils/utils";
import { SuccessType, useLoading } from "../../Modules/Common";
import { TDataPermissionGroup } from "../../Modules/Permission";
import ControlledSelectInput from "../../Components/Form/ControlledInputs/ControlledSelectInput";
import { SelectOption } from "../../Components/Form/Inputs/SelectInput";

const { Title } = Typography;

const schema: yup.SchemaOf<TFormRolePermission> = yup.object().shape({
    name: yup.string().optional(),
    roleId: yup.number().required("Field Key wajib diisi"),
    permissionKeys: yup.array().required("Field Key wajib diisi"),
});

type TPropsRole = {
    data: TDataRole;
    permissionGroup: TDataPermissionGroup;
    id: string;
    isUpdate: boolean;
    roles: TDataRole[];
};

const FormRolePermission = (props: TPropsRole): JSX.Element => {
    const { data, roles, permissionGroup, id, isUpdate = false } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [permissionKeys, setPermissionKeys] = useState(data?.permissions.map(permission => permission.key) || []);

    const {
        handleSubmit,
        control,
        formState: { isValid },
    } = useForm<TFormRolePermission>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            ...data, roleId: data?.id || null, permissionKeys
        },
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        if (isUpdate) {
            return Inertia.post(
                `${EndpointRoute.UpdateRolePermission}`,
                {
                    roleId: data.roleId,
                    permissionKeys
                },
                {
                    onSuccess: (success) => {
                        setIsLoading(false);
                        const message = (success.props.success as SuccessType)
                            ?.message;
                        notifySuccess(message);
                    },

                    onError: (data) => {
                        setIsLoading(false);
                    },
                }
            );
        }
        return Inertia.post(EndpointRoute.CreateRolePermission,
            {
                roleId: data.roleId,
                permissionKeys
            }, {
            onSuccess: (success) => {
                setIsLoading(false);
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
    
    return (
        <Main
            title={`${isUpdate ? "Update" : "Create"}`}
            breadcrumbs={[
                { label: "Roles", href: `${Route.Role}` },
                {
                    label: isUpdate ? "Update" : "Create",
                    href: `${Route.CreateRolePermission}`,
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

                    {
                        isUpdate &&
                        (<ControlledTextInput
                            control={control}
                            disabled={true}
                            name="name"
                            label="name"
                            placeholder="Masukkan Nama"
                        />
                        )
                    }
                    
                    {
                        !isUpdate &&
                        (
                            <ControlledSelectInput
                                name="roleId"
                                label="Role"
                                control={control}
                                placeholder="Pilih Role"
                                options={roleOptions}
                            />
                        )
                    }

                    {Object.keys(permissionGroup).map((key) => {
                        return (
                            <>
                                <Row>
                                    {camelToSanake(key).replace("_", " ").toUpperCase()}
                                </Row>
                                <Row>
                                    <Checkbox.Group
                                        defaultValue={getInstersec(permissionGroup[key], permissionKeys)}
                                        onChange={(values: string[]) => {
                                            const initialValue = getInstersec(permissionGroup[key], permissionKeys);
                                            const permissionProcess = deleteArrayByValues(permissionKeys, initialValue);
                                            const mergeWithChoosen = []
                                            mergeWithChoosen.push(...permissionProcess, ...values);
                                            setPermissionKeys(mergeWithChoosen);
                                        }}
                                    >
                                        <Row>
                                            {permissionGroup[key].map(
                                                permissionSet => (
                                                    <Col span={6}>
                                                        <Checkbox value={permissionSet}>{permissionSet}</Checkbox>
                                                    </Col>
                                                )
                                            )}
                                        </Row>
                                    </Checkbox.Group>
                                </Row>
                                <br />
                            </>
                        )
                    })}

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
        </Main >
    );
};

export default FormRolePermission;
