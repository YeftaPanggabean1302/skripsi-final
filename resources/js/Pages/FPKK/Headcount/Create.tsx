import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Form,
    InputNumber,
    Row,
    Select,
    Space,
    Typography,
} from "antd";
import React, { useMemo } from "react";
import * as yup from "yup";

import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { TFormHeadcountFPKK } from "@/Modules/FPKK";
import { TDataHeadcount } from "@/Modules/Headcount";
import { anyComma, createYupSync, each3Digits } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

interface IPropsCreateHeadcount {
    headcountsData: TDataHeadcount[];
    fpkkId: number;
    fpkkBudget: number;
}

const schema: yup.SchemaOf<TFormHeadcountFPKK> = yup.object().shape({
    headcount_id: yup.number().required("Field Beban Headcount wajib diisi"),
});

const yupSync = createYupSync(schema);

const CreateHeadcountPage = (props: IPropsCreateHeadcount) => {
    const { headcountsData, fpkkBudget, fpkkId } = props;

    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const watchHeadcountLoadId = Form.useWatch("headcount_id", form);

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

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(
            `${Route.FPKK}/${fpkkId}${EndpointRoute.CreateHeadcountFPKK}`,
            data,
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

    const handleCancel = () => {
        Inertia.replace(`${Route.FPKK}/${fpkkId}`);
    };

    return (
        <>
            <Main title="Formulir Persetujuan Kegiatan Kesekretariatan">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar FPKK", href: Route.FPKK },
                        {
                            label: "Detail FPKK",
                            href: `${Route.FPKK}/${fpkkId}`,
                        },
                        { label: "Tambah Headcount", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        labelAlign="left"
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                        disabled={isLoading}
                    >
                        <ZenContainer title="Tambah Headcount">
                            <Form.Item
                                name="headcount_id"
                                label="Beban Headcount"
                                rules={[yupSync("headcount_id")]}
                            >
                                <Select
                                    placeholder="DSP (310) - Beban Bina Lingkungan (509030107)"
                                    options={headcountOptions}
                                />
                            </Form.Item>
                            <Form.Item label="Jumlah (Rp)">
                                <InputNumber
                                    value={String(
                                        selectedHeadcount?.available_budget ||
                                            0,
                                    )}
                                    formatter={(value) =>
                                        value?.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        value?.replace(anyComma, "")
                                    }
                                    style={{ width: "100%" }}
                                    prefix={
                                        <Typography.Text
                                            style={{ marginRight: "-4px" }}
                                        >
                                            Rp
                                        </Typography.Text>
                                    }
                                    readOnly
                                />
                            </Form.Item>

                            <Form.Item label="Terpakai">
                                <InputNumber
                                    prefix={
                                        <Typography.Text
                                            style={{ marginRight: "-4px" }}
                                        >
                                            Rp
                                        </Typography.Text>
                                    }
                                    value={String(fpkkBudget || 0)}
                                    formatter={(value) =>
                                        value?.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        value?.replace(anyComma, "")
                                    }
                                    style={{ width: "100%" }}
                                    readOnly
                                />
                            </Form.Item>
                            <Form.Item label="Sisa">
                                <InputNumber
                                    prefix={
                                        <Typography.Text
                                            style={{ marginRight: "-4px" }}
                                        >
                                            Rp
                                        </Typography.Text>
                                    }
                                    value={String(
                                        selectedHeadcount?.available_budget
                                            ? Number(
                                                  selectedHeadcount?.available_budget,
                                              ) - Number(fpkkBudget)
                                            : 0,
                                    )}
                                    formatter={(value) =>
                                        value?.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        value?.replace(anyComma, "")
                                    }
                                    style={{ width: "100%" }}
                                    readOnly
                                />
                            </Form.Item>
                            <Row justify="start">
                                <Space>
                                    <Button onClick={handleCancel}>
                                        Batal
                                    </Button>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        loading={isLoading}
                                        disabled={
                                            selectedHeadcount?.available_budget &&
                                            Number(
                                                selectedHeadcount?.available_budget,
                                            ) -
                                                Number(fpkkBudget) <
                                                0
                                        }
                                    >
                                        Simpan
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

export default CreateHeadcountPage;
