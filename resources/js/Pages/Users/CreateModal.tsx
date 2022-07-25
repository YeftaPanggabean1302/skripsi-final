import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { TDataRole } from "@/Modules/Role";
import { TFormUser } from "@/Modules/User";
import { setServerError, useServerError } from "@/Utils/error";
import { PlusOutlined } from "@ant-design/icons";
import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import { Button, Form, Row, Space } from "antd";
import Modal from "antd/lib/modal/Modal";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const schema: yup.SchemaOf<TFormUser> = yup.object().shape({
    username: yup.string().required("Field Username wajib diisi"),
    name: yup.string().required("Field Nama wajib diisi"),
    email: yup.string().required("Field Email wajib diisi"),
    division: yup.string(),
    roleId: yup.number().required("Field Role wajib diisi"),
    isActive: yup.boolean(),
});

type TPropsUser = {
    roles?: TDataRole[];
};

type TFormCreateUser = {
    username: string;
    name: string;
    email: string;
    division: string;
    roleId: number;
};

const CreateModal = (props: TPropsUser): JSX.Element => {
    const [visible, setVisible] = React.useState(false);
    const [confirmLoading, setConfirmLoading] = React.useState(false);
    const [usernameOptions, setUsernameOptions] = React.useState([]);
    const {isLoading, setIsLoading} = useLoading();
    const {roles} = props;

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        setValue,
        getValues,
        reset,
        clearErrors,
    } = useForm<TFormCreateUser>({
        mode: "all",
        resolver: yupResolver(schema),
        defaultValues: {
            username: "",
            name: "",
            email: "",
            division: "",
            roleId: 0,
        },
    });

    const [form] = Form.useForm();

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        setConfirmLoading(true);
        Inertia.post(EndpointRoute.CreateUser, data, {
            onSuccess: (page) => {
                setIsLoading(false);
                setConfirmLoading(false);
                if (!page.props.error) {
                    setVisible(false);
                }
            }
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

    const onLdapChange = (value: string) => {
        if (value.length < 3) {
            return;
        }

        clearErrors();
        setIsLoading(true);
        setConfirmLoading(true);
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
                setConfirmLoading(false);
            });
    };

    const onLdapSearch = (value: string) => {
        if (value.length < 3) {
            return;
        }

        setIsLoading(true);
        setConfirmLoading(true);
        fetch(`${Route.LdapFindUser}/${value}`, {
            method: "GET",
        })
            .then((response) => response.json())
            .then((data) => {
                setIsLoading(false);
                setConfirmLoading(false);
                setUsernameOptions(data);
            });
    };

    /** start modal */
    const showModal = () => {
        setVisible(true);
    };

    const handleModalCancel = () => {
        setVisible(false);
        reset();
        form.setFieldsValue(getValues());
    };

    return (
        <>
            <Button type="primary" onClick={showModal}>
                <PlusOutlined className="data-table-menu__add-button__icon" />
                Tambah Pengguna
            </Button>

            <Modal
                title="Form Tambah Pengguna"
                visible={visible}
                confirmLoading={confirmLoading}
                onCancel={handleModalCancel}
                footer={null}
                maskClosable={false}
                destroyOnClose={true}
            >
                <Form
                    form={form}
                    layout="vertical"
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

                    <Row justify="end">
                        <Space>
                            <Button type="ghost" onClick={handleModalCancel}>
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
            </Modal>
        </>
    );
};

export default CreateModal;
