import React from "react";
import { Button, Row, Form, Space, Col, Input, Select } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import { TDataFormProposal } from "@/Modules/Proposals";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import Axios from "axios";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import { useDidUpdateEffect } from "@/Utils/hooks";

const schema: yup.SchemaOf<TDataFormProposal> = yup.object().shape({
    proposal_number: yup.string().required("Field nomor proposal wajib diisi"),
    sector_id: yup.number().required("Field sektor wajib diisi"),
    location_id: yup.number().required("Field lokasi wajib diisi"),
    stakeholder_id: yup.number().nullable(),
    beneficiary_id: yup.number().required("Field penerima bantuan wajib diisi"),
    stakeholderDepartment: yup.string().nullable(),
    title: yup.string().required("Field judul proposal wajib diisi"),
    type: yup.string().required("Field tipe proposal wajib diisi"),
    description: yup.string().required("Field rincian kegiatan wajib diisi"),
    number_of_beneficiary: yup
        .number()
        .required("Field penerima manfaat wajib diisi"),
    proposed_budget: yup.number().required("Field anggaran usulan wajib diisi"),
    need_a_survey: yup.boolean(),
});

const Create = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post("EndpointRoute.CreateLegalReview", data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleDraft = async () => {
        form.validateFields();

        setIsLoading(true);
        const data = form.getFieldsValue();
        Inertia.put("EndpointRoute.DraftLegalReview", data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    return (
        <>
            <Main
                title="Tambah Legal Review"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Legal Review", href: Route.LegalReview },
                    { label: "Tambah Legal Review", href: null },
                ]}
            >
                <Container title="Tambah Legal Review">
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <Form.Item label="Nomor">
                            <Input />
                        </Form.Item>
                        <Form.Item label="No Memo DSP ">
                            <Select />
                        </Form.Item>
                        <Form.Item label="Nomor / Judul Proposal">
                            <Input />
                        </Form.Item>
                        <Form.Item label="Perihal">
                            <Input.TextArea rows={4} />
                        </Form.Item>
                        <Form.Item label="Lampiran Draft PKS">
                            <Select />
                        </Form.Item>
                        <Form.Item label="Lampiran Legal Review">
                            <Select />
                        </Form.Item>

                        <Row justify="start">
                            <Space>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={isLoading}
                                >
                                    Kirim
                                </Button>
                                <Button type="ghost" onClick={handleDraft}>
                                    Simpan
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </Container>
            </Main>
        </>
    );
};

export default Create;
