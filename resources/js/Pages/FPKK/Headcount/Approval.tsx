import { Main } from "@/Layouts/Main";
import { Button, Col, Form, Input, Row, Select, Space } from "antd";
import React from "react";

import { Inertia } from "@inertiajs/inertia";

import Container from "@/Components/Container/Container";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { TDataApprovalHeadcountFPKKForm } from "@/Modules/FPKK";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import { createYupSync } from "@/Utils/utils";
import { TDataUser } from "@/Modules/User";
import MainContent from "@/Components/Container/MainContent";

const schema: yup.SchemaOf<TDataApprovalHeadcountFPKKForm> = yup
    .object()
    .shape({
        is_approve: yup.boolean().required("Field Keputusan wajib diisi"),
        notes: yup.string().when("is_approve", {
            is: 0,
            then: yup.string().required("Field Masukan wajib diisi"),
        }),
    });

const yupSync = createYupSync(schema);

type FPKKApprovalProps = {
    id: string;
    options: Array<string>;
    user: {
        info: TDataUser;
    };
};

const FPKKApproval = (props: FPKKApprovalProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchIsApprove = Form.useWatch("is_approve", form);

    const onSubmit = (fpkkData) => {
        setIsLoading(true);

        return Inertia.post(
            `${Route.FPKK}/${props?.id}${EndpointRoute.ApprovalHeadcountFPKK}`,
            fpkkData,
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
                    { label: "Daftar FPKK", href: Route.FPKK },
                    {
                        label: "Detail FPKK",
                        href: `${Route.FPKK}/${props?.id}`,
                    },
                    {
                        label: "Keputusan Headcount",
                        href: null,
                    },
                ]}
            >
                <Form
                    form={form}
                    labelCol={{ offset: 6, span: 12 }}
                    wrapperCol={{ offset: 6, span: 12 }}
                    colon={false}
                    onFinish={onSubmit}
                    disabled={isLoading}
                    layout="vertical"
                >
                    <Container>
                        <Form.Item
                            name="role_id"
                            hidden
                            initialValue={props.user.info.role.id}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            name="is_approve"
                            label="Keputusan"
                            rules={[yupSync("is_approve")]}
                        >
                            <Select
                                placeholder="Pilih Keputusan"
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
                    </Container>

                    <Row
                        align="middle"
                        justify="center"
                        style={{ marginTop: "2rem" }}
                    >
                        <Col xl={12}>
                            <Space direction="horizontal">
                                <Button onClick={cancelHandler}>Batal</Button>

                                <Button type="primary" htmlType="submit">
                                    Simpan
                                </Button>
                            </Space>
                        </Col>
                    </Row>
                </Form>
            </MainContent>
        </Main>
    );
};

export default FPKKApproval;
