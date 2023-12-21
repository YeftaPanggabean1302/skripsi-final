import { Main } from "@/Layouts/Main";
import { Button, Col, Form, Input, Row, Select, Space } from "antd";
import React from "react";

import { Inertia } from "@inertiajs/inertia";

import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { FPKKPhase, TDataApprovalFPKKForm, TDataFPKK } from "@/Modules/FPKK";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

type TDataUser = {
    id: number;
    role_id: number;
    role: string;
    name: string;
};

type FPKKApprovalProps = {
    id: string;
    options: Array<string>;
    directorUsers: TDataUser[];
    fpkkData: {
        data: TDataFPKK;
    };
    user: {
        info: TDataUser;
    };
    currentPhase: {
        data: FPKKPhase;
    };
};

const FPKKApproval = (props: FPKKApprovalProps): JSX.Element => {
    const schema: yup.SchemaOf<TDataApprovalFPKKForm> = yup.object().shape({
        user_ids: yup.array(yup.number()).test({
            message: `Jumlah directur yang harus dipilih adalah ${props.fpkkData.data.director_count}`,
            test: (arr) => {
                return arr?.length === props.fpkkData.data.director_count;
            },
        }),
        attachment: yup.string().required(),
        role_id: yup.number(),
        user_id: yup.number(),
        is_approve: yup.boolean().required("Field Persetujuan wajib diisi"),
        notes: yup.string().required("Field Masukan wajib diisi"),
    });

    const yupSync = createYupSync(schema);

    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchIsApprove = Form.useWatch("is_approve", form);

    const onSubmit = (formData) => {
        setIsLoading(true);
        const payload = {
            ...formData,
            ...(formData.user_ids?.length
                ? {
                      role_ids: props.directorUsers.reduce((a, c) => {
                          if (formData.user_ids.includes(c.id))
                              return [...a, c.role_id];
                          else return a;
                      }, []),
                  }
                : {}),
        };
        return Inertia.post(
            `${EndpointRoute.ApprovalFPKK}/${props?.id}`,
            payload,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, (key, obj) =>
            form.setFields([
                {
                    name: key,
                    errors: [obj.message],
                },
            ]),
        );
    });

    const cancelHandler = () => {
        Inertia.get(`${Route.FPKK}/${props?.id}`);
    };

    const isApproveOption = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Disetujui",
                value: 1,
            },
            {
                label: "Masukan",
                value: 0,
            },
        ];
    }, []);

    return (
        <Main title="Formulir Persetujuan Kegiatan Kesekretariatan">
            <MainContent
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar FPKK", href: Route.FPKK },
                    {
                        label: "Detail FPKK",
                        href: `${Route.FPKK}/${props?.id}`,
                    },
                    {
                        label: "Persetujuan FPKK",
                        href: null,
                    },
                ]}
            >
                <Form
                    form={form}
                    colon={false}
                    onFinish={onSubmit}
                    disabled={isLoading}
                    layout="vertical"
                >
                    <ZenContainer title="Persetujuan FPKK">
                        <Form.Item
                            name="role_id"
                            hidden
                            initialValue={props.currentPhase.data.role_id}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="user_id"
                            hidden
                            initialValue={props.currentPhase.data.user_id}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="is_approve"
                            label="Persetujuan"
                            rules={[yupSync("is_approve")]}
                        >
                            <Select
                                placeholder="Pilih Persetujuan"
                                options={isApproveOption}
                            />
                        </Form.Item>

                        {watchIsApprove === 0 && (
                            <Form.Item
                                name="notes"
                                label="Masukan"
                                rules={[yupSync("notes")]}
                            >
                                <Input.TextArea placeholder="Masukan" />
                            </Form.Item>
                        )}

                        <Space direction="horizontal">
                            <Button onClick={cancelHandler}>Batal</Button>

                            <Button type="primary" htmlType="submit">
                                Simpan
                            </Button>
                        </Space>
                    </ZenContainer>
                </Form>
            </MainContent>
        </Main>
    );
};

export default FPKKApproval;
