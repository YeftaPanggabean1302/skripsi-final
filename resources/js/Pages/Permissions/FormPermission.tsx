import React from "react";
import { Button, Row, Form, Space } from "antd";
import { Main } from "../../Layouts/Main";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import { TFormPermission, TDataPermission } from "../../Modules/Permission";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import { Inertia } from "@inertiajs/inertia";
import { Route, EndpointRoute } from "../../Enums/Route";
import { useLoading } from "../../Modules/Common";
import { useServerError, setServerError } from "../../Utils/error";

const schema: yup.SchemaOf<TFormPermission> = yup.object().shape({
    key: yup.string().required("Field Key wajib diisi"),
    name: yup.string().required("Field Nama wajib diisi"),
});

type TPropsPermission = {
    data: TDataPermission;
    id: string;
    isUpdate: boolean;
};

const FormPermission = (props: TPropsPermission): JSX.Element => {
    const { data, id, isUpdate = false } = props;

    const { isLoading, setIsLoading } = useLoading();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
    } = useForm<TFormPermission>({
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
                `${EndpointRoute.UpdatePermission}/${id}`,
                data,
                {
                    onFinish: (data) => {
                        setIsLoading(false);
                    },
                }
            );
        }
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(Route.Permission);
    };

    return (
        <Main
            title={`${isUpdate ? "Update" : "Create"}`}
            breadcrumbs={[
                { label: "Permissions", href: `${Route.Permission}` },
                {
                    label: isUpdate ? "Update" : "Create",
                    href: `${Route.UpdatePermission}`,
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
                        name="key"
                        label="Key"
                        disabled={true}
                        placeholder="Masukkan Key"
                    />

                    <ControlledTextInput
                        control={control}
                        name="name"
                        label="Name"
                        placeholder="Masukkan Nama"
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

export default FormPermission;
