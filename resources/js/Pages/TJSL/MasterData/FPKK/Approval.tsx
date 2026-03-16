import { Main } from "@/Layouts/Main";
import { Button, Form, Input, Select, Space } from "antd";
import React from "react";

import { Inertia } from "@inertiajs/inertia";

import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

type TDataFPKK = {
    id: number;
    nomor_fpkk: string;
    // ... other fields if needed
};

type FPKKApprovalProps = {
    id: number;
    fpkkData: TDataFPKK;
};

const FPKKApproval = (props: FPKKApprovalProps): JSX.Element => {
    const schema = yup.object().shape({
        is_approve: yup.number().required("Field Persetujuan wajib diisi"),
        notes: yup.string().when("is_approve", {
            is: 0,
            then: yup.string().required("Field Masukan wajib diisi"),
        }),
    });

    const yupSync = createYupSync(schema);

    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchIsApprove = Form.useWatch("is_approve", form);

    const onSubmit = (formData) => {
        setIsLoading(true);
        return Inertia.post(
            `/tjsl/fpkk/${props?.id}/approval`,
            formData,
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
        Inertia.get(`/tjsl/fpkk/detail/${props?.id}`);
    };

    const isApproveOption = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Disetujui",
                value: 1,
            },
            {
                label: "Masukan / Feedback",
                value: 0,
            },
        ];
    }, []);

    return (
        <Main title="Formulir Persetujuan Kegiatan Kesekretariatan">
            <MainContent
                breadcrumbs={[
                    { label: "Dashboard", href: "/tjsl" },
                    { label: "Daftar FPKK", href: "/tjsl/fpkk" },
                    {
                        label: "Detail FPKK",
                        href: `/tjsl/fpkk/detail/${props?.id}`,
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
                                label="Masukan / Catatan"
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
