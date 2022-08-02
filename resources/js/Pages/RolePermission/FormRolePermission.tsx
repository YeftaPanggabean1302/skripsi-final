import React from "react";
import { Button, Row, Form, Space, Typography, Col, Table, Checkbox } from "antd";
import { Main } from "../../Layouts/Main";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import { TFormRole, TDataRole } from "../../Modules/Role";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import { Inertia } from "@inertiajs/inertia";
import { Route } from "../../Enums/Route";
import { useLoading } from "../../Modules/Common";
import { setServerError, useServerError } from "../../Utils/error";
import { ColumnsType } from "antd/lib/table";
import { CheckboxChangeEvent } from "antd/lib/checkbox";
import { ModulePermission, modulePermissions } from '../../Modules/Role';

const schema: yup.SchemaOf<TFormRole> = yup.object().shape({
    name: yup.string().required("Field Nama wajib diisi"),
    modulePermissions: yup.array()
});

type TPropsRole = {
    data: TDataRole;
    id: string;
    isUpdate: boolean;
};



const FormRolePermission = (props: TPropsRole): JSX.Element => {
    const { data, id, isUpdate = false } = props;
    const { isLoading, setIsLoading } = useLoading();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        setValue,
        getValues,
    } = useForm<TFormRole>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            name: "",
            modulePermissions,
        },
    });

    const onSubmit = handleSubmit((data) => {
        const transformData = {
            name: data.name,
            modulePermissions: data.modulePermissions
                .map((module) => ({
                    module: module.module,
                    permissions: module.permissions
                        .filter((permission) => permission.isChecked)
                        .map((permission) => permission.key),
                }))
                .filter((module) => module.permissions.length !== 0),
        };
        console.log(transformData);
        // TODO
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.replace(Route.RolePermission);
    };

    const permissionClickHandler = (
        e: CheckboxChangeEvent,
        module: ModulePermission
    ) => {
        const permissionKey = e.target.name;
        const isChecked = e.target.checked;
        const newValue = getValues().modulePermissions.map((mdl) => {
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
        setValue("modulePermissions", newValue);
    };

    const columns: ColumnsType<ModulePermission> = [
        {
            title: "Modul",
            dataIndex: "module",
            key: "module",
            render: (_, record) => (
                <Typography.Text style={{ whiteSpace: "nowrap" }}>
                    {record.module}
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
                            {permission.name}
                        </Checkbox>
                    ))}
                </Row>
            ),
        },
    ];

    return (
        <Main
            title={`${isUpdate ? "Edit Peran & Akses" : "Peran & Akses Baru"}`}
            breadcrumbs={[
                { label: "Peran & Akses", href: `${Route.RolePermission}` },
                {
                    label: isUpdate
                        ? "Edit Peran & Akses"
                        : "Peran & Akses Baru",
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
                            name="name"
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
                        dataSource={getValues().modulePermissions}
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
