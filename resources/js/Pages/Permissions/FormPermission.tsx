import React from "react";
import { Button, Typography, Row, Form, Space } from "antd";
import { Main } from "../../Layouts/Main";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import * as yup from "yup";
import { TFormPermission, TDataPermission } from "../../Modules/Permission";
import ControlledTextInput from "../../Components/Form/ControlledInputs/ControlledTextInput";
import { Inertia } from "@inertiajs/inertia";
import { Route, EndpointRoute } from "../../Enums/Route";
import { notifySuccess, setServerError } from "../../Utils/utils";
import { ErrorType, SuccessType, useLoading } from "../../Modules/Common";
import { usePage } from "@inertiajs/inertia-react";

const { Title } = Typography;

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
    const { success } = usePage().props;
    if (success) {
        const message = (success as SuccessType)?.message;
        notifySuccess(message);
    }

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
                    onSuccess: (success) => {
                        setIsLoading(false);
                    },
                    onError: (data) => {
                        setIsLoading(false);
                    },
                }
            );
        }
    });

    const error = usePage().props.error as ErrorType;
    React.useEffect(() => {
        setServerError(error, setError);
    }, [error]);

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

export default FormPermission;
