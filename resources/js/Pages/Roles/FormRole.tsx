import React from "react";
import { Button, Row, Form, Space } from "antd";
import { Main } from "../../Layouts/Main";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import { TFormRole, TDataRole } from "../../Modules/Role";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import { Inertia } from "@inertiajs/inertia";
import { Route, EndpointRoute } from "../../Enums/Route";
import { useLoading } from "../../Modules/Common";
import { setServerError, useServerError } from "../../Utils/error";

const schema: yup.SchemaOf<TFormRole> = yup.object().shape({
    key: yup.string().required("Field Key wajib diisi"),
    name: yup.string().required("Field Nama wajib diisi"),
});

type TPropsRole = {
    data: TDataRole;
    id: string;
    isUpdate: boolean;
};

const FormRole = (props: TPropsRole): JSX.Element => {
    const { data, id, isUpdate = false } = props;
    const { isLoading, setIsLoading } = useLoading();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
    } = useForm<TFormRole>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            ...data,
        },
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        if (isUpdate) {
            return Inertia.post(
                `${EndpointRoute.UpdateRole}/${id}`,
                {
                    key: data.key,
                    name: data.name,
                },
                {
                    onFinish: (data) => {
                        setIsLoading(false);
                    },
                }
            );
        }
        return Inertia.post(EndpointRoute.CreateRole, data, {
            onFinish: (data) => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(Route.Role);
    };

    return (
        <Main
            title={`${isUpdate ? "Update" : "Create"}`}
            breadcrumbs={[
                { label: "Roles", href: `${Route.Role}` },
                {
                    label: isUpdate ? "Update" : "Create",
                    href: `${Route.CreateRole}`,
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
                    <ControlledTextInput
                        control={control}
                        name="name"
                        label="Name"
                        placeholder="Masukkan Nama"
                    />

                    <ControlledTextInput
                        control={control}
                        name="key"
                        label="Key"
                        placeholder="Masukkan Key"
                    />

                    <Row justify="end">
                        <Space>
                            <Button type="ghost" onClick={handleCancel}>
                                Cancel
                            </Button>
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

export default FormRole;
