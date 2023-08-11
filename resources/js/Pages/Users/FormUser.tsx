import React from "react";
import { Button, Checkbox, Form, Input, Row, Select, Space } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "../../Layouts/Main";
import { TDataUser, TFormUser } from "../../Modules/User";
import { EndpointRoute, Route } from "../../Enums/Route";
import { SelectOption } from "../../Components/Form/Inputs/SelectInput";
import { useLoading } from "../../Modules/Common";
import { TDataRole } from "../../Modules/Role";
import { useServerFormError } from "../../Utils/error";
import ContainerForm from "../../Components/Form/Components/Container";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import { debounce } from "@/Utils/debounce";

const schema: yup.SchemaOf<TFormUser> = yup.object().shape({
    email: yup.string().required("Field Email wajib diisi"),
    username: yup.string().required("Field Username wajib diisi"),
    name: yup.string().required("Field Nama wajib diisi"),
    roleId: yup.number().required("Field Role wajib diisi"),
    division: yup.string().nullable(),
    phone_numbers: yup.string().nullable(),
    whatsapp_number: yup.string().nullable(),
    is_phone_whatsapp: yup.boolean(),
    isActive: yup.boolean(),
});

const yupSync = createYupSync(schema);

type TPropsUser = {
    data: TDataUser;
    roles: TDataRole[];
    id: string;
    isUpdate: boolean;
};

const FormUser = (props: TPropsUser): JSX.Element => {
    const { data, id, roles, isUpdate = false } = props;
    const { isLoading: isAddLoading, setIsLoading: setIsAddLoading } =
        useLoading();
    const { isLoading: isUsernameLoading, setIsLoading: setIsUsernameLoading } =
        useLoading();
    const [usernameOptions, setUsernameOptions] = React.useState([]);
    const [createMore, setCreateMore] = React.useState(false);
    const [form] = Form.useForm();

    const watchIsPhoneWhatsapp = Form.useWatch("is_phone_whatsapp", form);

    const onSubmit = async () => {
        await form.validateFields();

        setIsAddLoading(true);

        const data = form.getFieldsValue();

        if (isUpdate) {
            return Inertia.put(`${EndpointRoute.UpdateUser}/${id}`, data, {
                onFinish: (data) => {
                    setIsAddLoading(false);
                    setCreateMore(false);
                },
            });
        }

        return Inertia.post(
            `${EndpointRoute.CreateUser + createMore
                ? "?createmore=" + createMore
                : ""
            }`,
            data,
            {
                onFinish: () => {
                    setIsAddLoading(false);
                    setCreateMore(false);
                },
            },
        );
    };

    const roleOptions = React.useMemo<SelectOption[]>(() => {
        return roles.map((role) => {
            return {
                value: role.id,
                label: role.name,
            };
        });
    }, []);

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleCancel = () => {
        Inertia.replace(Route.User);
    };

    // khusus create
    const onLdapChange = debounce((value: string) => {
        if (value.length < 3) {
            return;
        }

        setIsUsernameLoading(true);
        fetch(`${Route.LdapGetUser}/${value}`, {
            method: "GET",
        })
            .then((response) => response.json())
            .then((data) => {
                if (data) {
                    form.setFieldsValue({
                        username: value,
                        name: data.name,
                        email: data.email,
                        division: data.division,
                        phone_numbers: data.phone_numbers,
                        whatsapp_number: data.whatsapp_number,
                    });
                }
            })
            .finally(() => {
                setIsUsernameLoading(false);
            });
    }, 300);

    // khusus create
    const onLdapSearch = debounce((value: string) => {
        if (value.length < 1) {
            return;
        }

        setIsUsernameLoading(true);
        fetch(`${Route.LdapFindUser}/${value}?limit=10`, {
            method: "GET",
        })
            .then((response) => response.json())
            .then((data) => {
                setUsernameOptions(data);
            })
            .finally(() => {
                setIsUsernameLoading(false);
            });
    }, 300);

    const createMoreHandler = async () => {
        setCreateMore(true);
        await onSubmit();
        setCreateMore(false);
    };

    return (
        <>
            <Main title={`${isUpdate ? "Edit" : "Tambah"} Pengguna`}>
                <MainContent
                    breadcrumbs={[
                        { label: "Data Pengguna", href: null },
                        { label: "Daftar Pengguna", href: `${Route.User}` },
                        {
                            label: `${isUpdate ? "Edit" : "Tambah"} Pengguna`,
                            href: `${isUpdate
                                ? `${Route.UpdateUser}/${id}`
                                : Route.CreateUser
                                }`,
                        },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        layout="vertical"
                        disabled={isAddLoading}
                        initialValues={{
                            ...data,
                            roleId: data?.role?.id,
                            isActive: !!data?.is_active,
                        }}
                    >
                        <ZenContainer
                            title={(isUpdate ? `Edit` : `Tambah`) + ` Pengguna`}
                        >
                            <Form.Item
                                rules={[yupSync]}
                                name="username"
                                label="Username"
                                required
                            >
                                {isUpdate ? (
                                    <Input readOnly />
                                ) : (
                                    <Select
                                        showSearch
                                        options={usernameOptions}
                                        onChange={onLdapChange}
                                        onSearch={onLdapSearch}
                                        optionFilterProp="label"
                                        placeholder="Masukan Username"
                                        notFoundContent={
                                            isUsernameLoading ? (
                                                <LoadingOutlined />
                                            ) : null
                                        }
                                    />
                                )}
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync]}
                                name="name"
                                label="Name"
                                required
                            >
                                <Input
                                    readOnly
                                    placeholder="Nama otomatis terisi"
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync]}
                                name="email"
                                label="Email"
                                required
                            >
                                <Input
                                    readOnly
                                    placeholder="Email otomatis terisi"
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync]}
                                name="division"
                                label="Divisi"
                            >
                                <Input
                                    readOnly
                                    placeholder="Divisi otomatis terisi"
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync]}
                                name="phone_numbers"
                                label="Nomor Telepon"
                            >
                                <Input
                                    readOnly
                                    placeholder="Nomor telepon otomatis terisi"
                                />
                            </Form.Item>

                            <Form.Item
                                name="is_phone_whatsapp"
                                valuePropName="checked"
                            >
                                <Checkbox>
                                    Pakai No Telepon untuk Whatsapp
                                </Checkbox>
                            </Form.Item>

                            {!watchIsPhoneWhatsapp && (
                                <Form.Item
                                    rules={[yupSync]}
                                    name="whatsapp_number"
                                    label="Nomor Whatsapp"
                                >
                                    <Input placeholder="Nomor whatsapp yang aktif" />
                                </Form.Item>
                            )}

                            <Form.Item
                                rules={[yupSync]}
                                name="roleId"
                                label="Role"
                                required
                            >
                                <Select
                                    options={roleOptions}
                                    placeholder="Pilih Role"
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync]}
                                name="isActive"
                                valuePropName="checked"
                            >
                                <Checkbox>Is Active</Checkbox>
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    {!isUpdate && (
                                        <Button
                                            onClick={createMoreHandler}
                                            className="btn-outline"
                                            loading={createMore && isAddLoading}
                                        >
                                            Tambahkan Data Lain
                                        </Button>
                                    )}
                                    <Button
                                        type="primary"
                                        onClick={onSubmit}
                                        loading={!createMore && isAddLoading}
                                    >
                                        {isUpdate ? "Ubah" : "Simpan"}
                                    </Button>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Batalkan
                                    </Button>
                                </Space>
                            </Row>
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default FormUser;
