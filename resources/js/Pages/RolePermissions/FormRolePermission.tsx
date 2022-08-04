import React from "react";
import { Button, Row, Form, Space, Typography, Col, Table, Checkbox } from "antd";
import { Main } from "../../Layouts/Main";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute, Route } from "../../Enums/Route";
import { useLoading } from "../../Modules/Common";
import { setServerError, useServerError } from "../../Utils/error";
import { ColumnsType } from "antd/lib/table";
import { CheckboxChangeEvent } from "antd/lib/checkbox";
import { TDataGroupRolePermission, TDataGroupRolePermissionsWithTitle, TFormRolePermissions } from "../../Modules/RolePermission";

const schema: yup.SchemaOf<TFormRolePermissions> = yup.object().shape({
    roleName: yup.string().required("Field Nama wajib diisi"),
    groupPermissions: yup.array(),
});

type TPropsRolePermissions = {
    isUpdate: boolean;
    permissions: TDataGroupRolePermissionsWithTitle[]
};

const FormRolePermission = (props: TPropsRolePermissions): JSX.Element => {
    const { permissions, isUpdate = false } = props;
    const { isLoading, setIsLoading } = useLoading();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        setValue,
        getValues,
    } = useForm<TFormRolePermissions>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            roleName: "",
            groupPermissions: permissions,
        },
    });

    const onSubmit = handleSubmit((data) => {
        const transformData = {
            roleName: data.roleName,
            groupPermissions: data.groupPermissions
                .map((module) => ({
                    permissions: module.permissions
                        .filter((permission) => permission.isChecked)
                        .map((permission) => permission.key),
                }))
                .filter((module) => module.permissions.length !== 0)
                .flatMap(p => p.permissions),
        };
        return Inertia.post(EndpointRoute.CreateRolePermission, transformData);
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.get(Route.RolePermission);
    };

    const permissionClickHandler = (
        e: CheckboxChangeEvent,
        module: TDataGroupRolePermission
    ) => {
        const permissionKey = e.target.name;
        const isChecked = e.target.checked;
        const newValue = getValues().groupPermissions.map((mdl) => {
            if (mdl.key !== module.key) return mdl;
            return {
                ...mdl,
                permissions: mdl.permissions.map((prmsn) => {
                    if (prmsn.key !== permissionKey) return prmsn;
                    return {
                        ...prmsn,
                        isChecked,
                    };
                }),
            };
        });
        setValue("groupPermissions", newValue);
    };

    const columns: ColumnsType<TDataGroupRolePermissionsWithTitle> = [
        {
            title: "Modul",
            dataIndex: "key",
            key: "key",
            render: (_, record) => (
                <Typography.Text style={{ whiteSpace: "nowrap" }}>
                    {record.label}
                </Typography.Text>
            ),
        },
        {
            title: "Akses",
            key: "permissions",
            dataIndex: "permissions",
            render: (_, record) => (
                <Row style={{ width: "100%" }} align="middle" justify="start">
                    {record.permissions.map((permission) => (
                        <Checkbox
                            key={permission.key}
                            name={permission.key}
                            onChange={(e) => permissionClickHandler(e, record)}
                        >
                            {permission.label}
                        </Checkbox>
                    ))}
                </Row>
            ),
        },
    ];

    return (
        <Main
            title={`${isUpdate ? "Edit Peran & Akses" : "Tambah Peran & Akses"}`}
            breadcrumbs={[
                { label: "Peran & Akses", href: `${Route.RolePermission}` },
                {
                    label: isUpdate
                        ? "Edit Peran & Akses"
                        : "Tambah Peran & Akses",
                    href: `${Route.CreateRolePermission}`,
                },
            ]}
        >
            <Typography.Title
                level={2}
                style={{ color: "#01058A", whiteSpace: "nowrap" }}
            >
                Tambah Data Peran & Akses
            </Typography.Title>
            <Form
                labelCol={{ span: 3 }}
                labelAlign="left"
                colon={false}
                style={{ width: "100%", marginTop: "2rem" }}
                onFinish={onSubmit}
            >
                <Row justify="start">
                    <Col xl={10}>
                        <ControlledTextInput
                            control={control}
                            name="roleName"
                            label="Nama Peran"
                            labelCol={{ xl: 24, sm: 24 }}
                            placeholder=""
                        />
                    </Col>
                </Row>

                <Typography.Text
                    style={{ color: "#000000", fontWeight: "bold" }}
                >
                    Semua Akses
                </Typography.Text>
                <Row style={{ width: "100%", marginTop: "1rem" }}>
                    <Table
                        loading={isLoading}
                        bordered
                        columns={columns}
                        dataSource={getValues().groupPermissions}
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
                            disabled={!isValid}
                            type="primary"
                            htmlType="submit"
                        >
                            Simpan
                        </Button>
                    </Space>
                </Row>
            </Form>
        </Main>
    );
};

export default FormRolePermission;
