import { Inertia } from "@inertiajs/inertia";
import { Button, Form, Input, InputNumber, Row, Select, Space } from "antd";
import React, { useMemo } from "react";
import * as yup from "yup";

import ContainerForm from "@/Components/Form/Components/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataFPKK } from "@/Modules/FPKK";

interface IPropsCreateHeadcount {
    fpkk: TDataFPKK;
    fpkkId: number;
}

// TODO change type and add validation
const schema: yup.SchemaOf<any> = yup.object().shape({});

const headcountsData = [
    {
        id: 1,
        headcount_load: "DSP (310) - Beban Bina Lingkungan (509030107)",
        available_budget: 1_000_000_000,
        year: 2022,
    },
];
const CreateHeadcountPage = (props: IPropsCreateHeadcount) => {
    const { fpkk, fpkkId } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const watchHeadcountLoadId = Form.useWatch("headcount_load", form);

    const selectedHeadcount = useMemo(
        () =>
            headcountsData.find(
                (headcount) => headcount.id === watchHeadcountLoadId,
            ),
        [watchHeadcountLoadId],
    );

    const headcountOptions = headcountsData.map((headcount) => ({
        label: headcount.headcount_load,
        value: headcount.id,
    }));

    const watchAvailableBudget = Form.useWatch("available_budget", form);

    const onSubmit = (data) => {
        setIsLoading(true);
        // TOOD change endpoint
        Inertia.post(EndpointRoute.CreateSector, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleCancel = () => {
        Inertia.replace(`${Route.FPKK}/${fpkkId}`);
    };

    return (
        <>
            <Main
                title="Formulir Persetujan Kegiatan Kesekretariatan"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar FPKK", href: Route.FPKK },
                    {
                        label: "Detail FPKK",
                        href: `${Route.FPKK}/${fpkkId}`,
                    },
                    // TODO change routing
                    { label: "Tambah Headcount", href: Route.CreateFPKK },
                ]}
            >
                <ContainerForm title="Tambah Headcount">
                    <Form
                        form={form}
                        labelAlign="left"
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                        disabled={isLoading}
                    >
                        <Form.Item name="fpkk_id" hidden initialValue={fpkkId}>
                            <Input disabled />
                        </Form.Item>
                        <Form.Item
                            name="headcount_load"
                            label="Beban Headcount"
                        >
                            <Select
                                placeholder="DSP (310) - Beban Bina Lingkungan (509030107)"
                                options={headcountOptions}
                            />
                        </Form.Item>
                        <Form.Item name="available_budget" label="Jumlah (Rp)">
                            <InputNumber
                                max={String(
                                    selectedHeadcount?.available_budget || 0,
                                )}
                                formatter={(value) =>
                                    value?.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                                }
                                parser={(value) =>
                                    value?.replace(/\$\s?|(,*)/g, "")
                                }
                                style={{ width: "100%" }}
                                prefix="Rp"
                                placeholder="8,950,081,192.00"
                            />
                        </Form.Item>

                        <Form.Item label="Terpakai">
                            <InputNumber
                                prefix="Rp"
                                value={String(
                                    selectedHeadcount?.available_budget || 0,
                                )}
                                formatter={(value) =>
                                    value?.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                                }
                                parser={(value) =>
                                    value?.replace(/\$\s?|(,*)/g, "")
                                }
                                style={{ width: "100%" }}
                                disabled
                            />
                        </Form.Item>
                        <Form.Item label="Sisa">
                            <InputNumber
                                prefix="Rp"
                                value={String(
                                    Number(
                                        selectedHeadcount?.available_budget ||
                                            0,
                                    ) - (Number(watchAvailableBudget) || 0),
                                )}
                                formatter={(value) =>
                                    value?.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                                }
                                parser={(value) =>
                                    value?.replace(/\$\s?|(,*)/g, "")
                                }
                                style={{ width: "100%" }}
                                disabled
                            />
                        </Form.Item>
                        <Row justify="start">
                            <Space>
                                <Button onClick={handleCancel}>Batal</Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={isLoading}
                                >
                                    Simpan
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </ContainerForm>
            </Main>
        </>
    );
};

export default CreateHeadcountPage;
