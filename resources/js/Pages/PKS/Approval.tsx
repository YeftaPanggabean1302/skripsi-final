import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Form, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";

import { Inertia } from "@inertiajs/inertia";

import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { EApprovalState, useLoading } from "@/Modules/Common";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import { TDataApprovalPKSForm } from "@/Modules/PKS";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

const schema: yup.SchemaOf<TDataApprovalPKSForm> = yup.object().shape({
    approve: yup.string().required("Field Persetujuan wajib diisi"),
    notes: yup.string().when("is_approve", {
        is: 0,
        then: yup.string().required("Field Masukan wajib diisi"),
    }),
});

type TPKSApprovalProps = {
    id: string;
    options: Array<string>;
};

const PKSApproval = (props: TPKSApprovalProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const { handleSubmit, control, setError, watch } =
        useForm<TDataApprovalPKSForm>({
            mode: "onChange",
            resolver: yupResolver(schema),
        });

    const onSubmit = handleSubmit((pks) => {
        setIsLoading(true);

        return Inertia.post(`${Route.PKS}/${props?.id}/approval`, pks, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.get(`${Route.PKS}/${props?.id}`);
    };

    const isApproveOption = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Disetujui",
                value: EApprovalState.APPROVED,
            },
            {
                label: "Masukan",
                value: EApprovalState.FEEDBACK,
            },
        ];
    }, []);

    return (
        <Main title="Perjanjian Kerja Sama (PKS)">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar Perjanjian Kerja Sama (PKS)",
                        href: Route.PKS,
                    },
                    {
                        label: "Detail PKS",
                        href: `${Route.PKS}/${props?.id}`,
                    },
                    {
                        label: "Persetujuan",
                        href: `${Route.PKS}/${props?.id}/approval`,
                    },
                ]}
            >
                <Form
                    form={form}
                    colon={false}
                    onFinish={onSubmit}
                    layout="vertical"
                    disabled={isLoading}
                >
                    <ZenContainer title="Persetujuan PKS">
                        <ControlledSelectInput
                            name="approve"
                            label="Persetujuan"
                            placeholder="Pilih Persetujuan"
                            control={control}
                            options={isApproveOption}
                            labelCol={{ xs: 24 }}
                        />

                        {watch("approve") === EApprovalState.FEEDBACK && (
                            <ControlledTextAreaInput
                                control={control}
                                name="notes"
                                label="Masukan"
                                labelCol={{ xs: 24 }}
                                placeholder="Masukan"
                            />
                        )}

                        <Space direction="horizontal">
                            <Button type="ghost" onClick={cancelHandler}>
                                Batal
                            </Button>

                            <Button
                                loading={isLoading}
                                type="primary"
                                htmlType="submit"
                            >
                                Kirim
                            </Button>
                        </Space>
                    </ZenContainer>
                </Form>
            </MainContent>
        </Main>
    );
};

export default PKSApproval;
