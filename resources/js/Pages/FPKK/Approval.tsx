import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Input, Row, Select, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";

import { Inertia } from "@inertiajs/inertia";

import Container from "@/Components/Container/Container";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { FPKKPhase, TDataApprovalFPKKForm, TDataFPKK } from "@/Modules/FPKK";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import { TDataUser, TUserInfo } from "@/Modules/User";
import { createYupSync } from "@/Utils/utils";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";

const schema: yup.SchemaOf<TDataApprovalFPKKForm> = yup.object().shape({
    user_ids: yup.array(yup.number()),
    attachment: yup.string().required(),
    role_id: yup.number(),
    user_id: yup.number(),
    is_approve: yup.boolean().required("Field Keputusan wajib diisi"),
    notes: yup.string().when("is_approve", {
        is: 0,
        then: yup.string().required("Field Feedback wajib diisi"),
    }),
});

const yupSync = createYupSync(schema);

type FPKKApprovalProps = {
    id: string;
    options: Array<string>;
    directorUsers: TDataUser[];
    fpkkData: TDataFPKK;
    user: {
        info: TDataUser;
    };
    currentPhase: {
        data: FPKKPhase;
    };
};

const FPKKApproval = (props: FPKKApprovalProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchIsApprove = Form.useWatch("is_approve", form);

    const onSubmit = (payload) => {
        setIsLoading(true);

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
        setServerError(error, () => null);
    });

    const cancelHandler = () => {
        Inertia.get(`${Route.FPKK}/${props?.id}`);
    };

    const isApproveOption = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Diterima",
                value: 1,
            },
            {
                label: "Feedback",
                value: 0,
            },
        ];
    }, []);

    const direkturOptions = props.directorUsers.map((user) => ({
        value: user.id,
        label: user.name,
    }));

    return (
        <Main
            title="Formulir Persetujan Kegiatan Kesekretariatan"
            breadcrumbs={[
                {
                    label: "Dashboard",
                    href: `${Route.Dashboard}`,
                },
                { label: "Daftar FPKK", href: Route.FPKK },
                { label: "Detail FPKK", href: `${Route.FPKK}/${props?.id}` },
                {
                    label: "Keputusan FPKK",
                    href: null,
                },
            ]}
        >
            <Form
                form={form}
                labelCol={{ offset: 6, span: 12 }}
                wrapperCol={{ offset: 6, span: 12 }}
                style={{ marginTop: "2rem" }}
                labelAlign="right"
                colon={false}
                onFinish={onSubmit}
                disabled={isLoading}
                layout="vertical"
            >
                <Container>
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
                        label="Keputusan"
                        rules={[yupSync]}
                    >
                        <Select
                            placeholder="Pilih Keputusan"
                            options={isApproveOption}
                        />
                    </Form.Item>
                    {watchIsApprove === 0 ? (
                        <Form.Item
                            name="notes"
                            label="Feedback"
                            rules={[yupSync]}
                        >
                            <Input.TextArea placeholder="Feedback" />
                        </Form.Item>
                    ) : (
                        <>
                            {props.fpkkData.director_count > 0 && (
                                <Form.Item
                                    name="user_ids"
                                    label="Direktur"
                                    rules={[yupSync]}
                                >
                                    <Select
                                        placeholder="Pilih Direktur"
                                        mode="multiple"
                                        options={direkturOptions}
                                        onChange={(value) => {
                                            if (
                                                value?.length >
                                                props.fpkkData.director_count
                                            ) {
                                                value.pop();
                                            }
                                        }}
                                    />
                                </Form.Item>
                            )}
                            <Form.Item
                                name="attachment"
                                label="Lampiran"
                                rules={[yupSync]}
                            >
                                <UploadFileInput
                                    placeholder="Tambah File"
                                    label=""
                                    module="fpkk"
                                    error=""
                                />
                            </Form.Item>
                        </>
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
        </Main>
    );
};

export default FPKKApproval;
