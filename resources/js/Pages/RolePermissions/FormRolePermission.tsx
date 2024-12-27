import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import {
    Button,
    Checkbox,
    Col,
    Form,
    Row,
    Space,
    Table,
    Typography,
} from "antd";
import React from "react";
import { Controller, useForm } from "react-hook-form";

import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import {
    TDataGroupRolePermissionsWithTitle,
    TDataRolePermission,
    TFormRolePermissions,
} from "@/Modules/RolePermission";
import { setServerError, useServerError } from "@/Utils/error";
import { Inertia } from "@inertiajs/inertia";
import { ColumnsType } from "antd/lib/table";
import * as yup from "yup";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TFormRolePermissions> = yup.object().shape({
    roleName: yup.string().required("Field Nama wajib diisi"),
    groupPermissions: yup.array().min(1, "Field Group Permission wajib diisi"),
});

type TPropsRolePermissions = {
    data: TDataRolePermission;
    isUpdate: boolean;
    permissions: TDataGroupRolePermissionsWithTitle[];
};

const FormRolePermission = (props: TPropsRolePermissions): JSX.Element => {
    const { data, permissions, isUpdate = false } = props;
    const { isLoading, setIsLoading } = useLoading();

    const { handleSubmit, control, setError, getValues } =
        useForm<TFormRolePermissions>({
            mode: "onChange",
            resolver: yupResolver(schema),
            defaultValues: isUpdate
                ? {
                      roleName: data.name,
                      groupPermissions: data.permissions,
                  }
                : {
                      roleName: "",
                      groupPermissions: [],
                  },
        });

    const onSubmit = handleSubmit((fData) => {
        setIsLoading(true);
        if (isUpdate) {
            return Inertia.put(
                `${EndpointRoute.UpdateRolePermission}/${data.id}`,
                fData,
                {
                    onFinish: () => setIsLoading(false),
                },
            );
        }

        return Inertia.post(EndpointRoute.CreateRolePermission, fData, {
            onFinish: () => setIsLoading(false),
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.get(Route.RolePermission);
    };

    const permissionClickHandler = (
        permissionKey: string,
        module: TDataGroupRolePermissionsWithTitle,
        onChange: (...event: any[]) => void,
    ) => {
        module.permissions.map((permission) => {
            if (permission.key === permissionKey) {
                if (getValues().groupPermissions.includes(permission.key)) {
                    const index = getValues().groupPermissions.indexOf(
                        permission.key,
                    );
                    if (index !== -1) {
                        getValues().groupPermissions.splice(index, 1);
                    }
                } else {
                    getValues().groupPermissions.push(permission.key);
                }
            }
        });

        onChange(getValues().groupPermissions);
    };

    const columns: ColumnsType<TDataGroupRolePermissionsWithTitle> = [
        {
            title: (
                <Typography.Text style={{ fontWeight: 600 }}>
                    Modul
                </Typography.Text>
            ),
            dataIndex: "key",
            key: "key",
            render: (_, record) => (
                <Typography.Text style={{ whiteSpace: "nowrap" }}>
                    {record.label}
                </Typography.Text>
            ),
        },
        {
            title: (
                <Typography.Text style={{ fontWeight: 600 }}>
                    Akses
                </Typography.Text>
            ),
            key: "permissions",
            dataIndex: "permissions",
            render: (_, record) => (
                <Row gutter={[16, 16]}>
                    {record.permissions.map((permission, index) => (
                        <Col span={24} lg={12} key={permission.key}>
                            <Controller
                                control={control}
                                name="groupPermissions"
                                render={({ field, fieldState: { error } }) => (
                                    <Checkbox
                                        name="groupPermissions"
                                        value={permission.key}
                                        onChange={(e) =>
                                            permissionClickHandler(
                                                e.target.value,
                                                record,
                                                field.onChange,
                                            )
                                        }
                                        defaultChecked={data?.permissions.includes(
                                            permission.key,
                                        )}
                                    >
                                        {permission.label}
                                    </Checkbox>
                                )}
                            />
                        </Col>
                    ))}
                </Row>
            ),
        },
    ];

    return (
        <Main
            title={`${
                isUpdate ? "Edit Peran & Akses" : "Tambah Peran & Akses"
            }`}
        >
            <MainContent
                breadcrumbs={[
                    { label: "Data Pengguna", href: null },
                    {
                        label: "Daftar Peran & Akses",
                        href: `${Route.RolePermission}`,
                    },
                    {
                        label: `${isUpdate ? "Edit" : "Tambah"} Peran & Akses`,
                        href: `${
                            isUpdate
                                ? `${Route.UpdateRolePermission}/${data.id}`
                                : Route.CreateRolePermission
                        }`,
                    },
                ]}
            >
                <Form
                    labelCol={{ span: 3 }}
                    labelAlign="left"
                    colon={false}
                    style={{ width: "100%", marginTop: "2rem" }}
                    onFinish={onSubmit}
                    disabled={isLoading}
                >
                    <Row justify="start">
                        <Col xl={10}>
                            <ControlledTextInput
                                control={control}
                                name="roleName"
                                label="Nama Peran"
                                labelCol={{ xl: 24, sm: 24 }}
                                placeholder=""
                                initialValue={data?.name}
                                required
                            />
                        </Col>
                    </Row>

                    <Typography.Text
                        style={{ color: "#000000", fontWeight: 600 }}
                    >
                        Semua Akses
                    </Typography.Text>
                    <Row style={{ width: "100%", marginTop: "1rem" }}>
                        <Table
                            loading={isLoading}
                            bordered
                            columns={columns}
                            rowKey="id"
                            dataSource={permissions}
                            style={{ width: "100%" }}
                            pagination={false}
                        />
                    </Row>
                    <Row align="middle" style={{ marginTop: "2rem" }}>
                        <Space direction="horizontal">
                            <Button type="ghost" onClick={cancelHandler}>
                                Batal
                            </Button>
                            <Button
                                loading={isLoading}
                                type="primary"
                                htmlType="submit"
                            >
                                Simpan
                            </Button>
                        </Space>
                    </Row>
                </Form>
            </MainContent>
        </Main>
    );
};

export default FormRolePermission;
