import { Main } from "@/Layouts/Main";
import { Button, Col, Form, Input, Row, Select, Space } from "antd";
import React from "react";

import { Inertia } from "@inertiajs/inertia";

import Container from "@/Components/Container/Container";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { ESpmType, TDataDecisionSPMForm } from "@/Modules/SPM";
import { TUserInfo } from "@/Modules/User";
import { useServerFormError } from "@/Utils/error";
import * as yup from "yup";
import { createYupSync } from "@/Utils/utils";
import MainContent from "@/Components/Container/MainContent";

type TDecisionProps = {
    id: string;
    options: Array<string>;
    user: TUserInfo;
    spmType: ESpmType;
    currentPhase: {
        data: {
            role_id: string;
            user_id: string | null;
        };
    };
    directorUsers: {
        id: number;
        name: string;
        role: string;
        role_id: string;
    }[];
};

const Decision = (props: TDecisionProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const { id } = props;

    const wathcIsApprove = Form.useWatch("is_approve", form);
    const wathcUserIds = Form.useWatch("user_ids", form);

    const schema: yup.SchemaOf<TDataDecisionSPMForm> = yup.object().shape({
        is_approve: yup.boolean().required("Field Keputusan wajib diisi"),
        notes: yup.string().when("is_approve", {
            is: 0,
            then: yup.string().required("Field Masukan wajib diisi"),
        }),
        upload_file: yup.string().when("is_approve", {
            is: 1,
            then: yup.string().required("Field Attachment wajib diisi"),
        }),
        attachment: yup.string(),
        role_id: yup.number(),
        user_id: yup.number(),
        user_ids: yup
            .array()
            .test(
                "required",
                `Field Direktur wajib dipilih minimal ${+props.spmType - 1}`,
                (value) => {
                    if (+props.spmType === 1) {
                        return true;
                    } else {
                        // validate when the selected user is less than required
                        return value?.length >= +props.spmType - 1;
                    }
                },
            ),
        role_ids: yup.array(),
    });

    const yupSync = createYupSync(schema);

    const onSubmit = (spm) => {
        setIsLoading(true);
        spm.role_ids = props.directorUsers
            ?.filter((directorUser) => spm.user_ids?.includes(directorUser.id))
            ?.map((director) => +director.role_id);

        return Inertia.post(`${Route.SPM}/${props?.id}/spm-approval`, spm, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerFormError(form);

    const cancelHandler = () => {
        Inertia.get(`${Route.SPM}/${props?.id}`);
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

    const directorOptions =
        props.directorUsers?.map((user) => ({
            value: user.id,
            label: `${user.name} - ${user.role}`,
        })) || [];

    const isShowDirectorInput =
        (props.spmType == ESpmType.MT200mLTE500m ||
            props.spmType == ESpmType.MT500m) &&
        !props.currentPhase?.data.user_id;

    const isSelectedDirectorDisabled =
        wathcUserIds?.length === +props.spmType - 1;

    return (
        <Main title="Surat Perintah Membayar">
            <MainContent
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar SPM", href: Route.SPM },
                    {
                        label: "Detail SPM",
                        href: `${Route.SPM}/${id}`,
                    },
                    { label: "Keputusan", href: null },
                ]}
            >
                <Form
                    form={form}
                    labelCol={{ span: 6 }}
                    labelAlign="right"
                    colon={false}
                    disabled={isLoading}
                    style={{ width: "100%", marginTop: "2rem" }}
                    onFinish={onSubmit}
                    initialValues={{
                        role_id: +props.currentPhase?.data?.role_id,
                        user_id: +props.currentPhase?.data?.user_id,
                    }}
                    layout="vertical"
                >
                    <Form.Item name="role_id" hidden>
                        <Input />
                    </Form.Item>
                    <Form.Item name="user_id" hidden>
                        <Input />
                    </Form.Item>

                    <Container>
                        <Row justify="center">
                            <Col xl={12}>
                                <Form.Item
                                    rules={[yupSync("is_approve")]}
                                    name="is_approve"
                                    label="Keputusan"
                                >
                                    <Select
                                        placeholder="Pilih Keputusan"
                                        options={isApproveOption}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>

                        {wathcIsApprove === 1 && (
                            <>
                                {isShowDirectorInput && (
                                    <Row justify="center">
                                        <Col xl={12}>
                                            <Form.Item
                                                rules={[yupSync("user_ids")]}
                                                name="user_ids"
                                                label="Direktur"
                                            >
                                                <Select
                                                    placeholder="Pilih Direktur"
                                                    options={directorOptions}
                                                    disabled={
                                                        isSelectedDirectorDisabled
                                                    }
                                                    mode="multiple"
                                                    allowClear
                                                />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                )}
                            </>
                        )}

                        {wathcIsApprove === 0 && (
                            <Row justify="center">
                                <Col xl={12}>
                                    <Form.Item
                                        rules={[yupSync("notes")]}
                                        name="notes"
                                        label="Masukan"
                                    >
                                        <Input.TextArea placeholder="Masukan" />
                                    </Form.Item>
                                </Col>
                            </Row>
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

export default Decision;
