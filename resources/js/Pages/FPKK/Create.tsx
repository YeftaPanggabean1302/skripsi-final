import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

import ContainerForm from "@/Components/Form/Components/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import FileInfo from "@/Components/Text/FileInfo";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { TFormSectors } from "@/Modules/Sectors";
import { setServerError, useServerError } from "@/Utils/error";
import { TFormFPKK } from "@/Modules/FPKK";

const dummyProposalNumber = [
    {
        label: "2020",
        value: 2020,
    },
    {
        label: "2021",
        value: 2021,
    },
    {
        label: "2022",
        value: 2022,
    },
];

const schema: yup.SchemaOf<TFormFPKK> = yup.object().shape({
    fpkk_number: yup.string().required("Field Nomor wajib diisi"),
    allocated_budget: yup
        .string()
        .required("Field Allocated Budget wajib diisi"),
    implementation_start_date: yup
        .date()
        .required("Field Mulai Pelaksanaan wajib diisi"),
    implementation_end_date: yup
        .date()
        .required("Field Selesai Pelaksanaan wajib diisi"),
    activity_name: yup.string().required("Field Nama Kegiatan wajib diisi"),
    activity_description: yup
        .string()
        .required("Field Uraian Kegiatan wajib diisi"),
    status: yup.string().required("Field Status wajib diisi"),
    proposal_id: yup.number().required("Field Proposal ID wajib diisi"),
    upload_file: yup.string().required("Field Lampiran FPKK wajib diisi"),
});

const CreatePage = (props) => {
    console.log("PROPS", props);
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TFormFPKK>({
        mode: "onChange",
        // resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        clearErrors();
        setIsLoading(true);

        data.status = "PROCESS";
        data.implementation_start_date = new Date();
        data.implementation_end_date = new Date();
        data.proposal_id = 6;
        data.allocated_budget = 7500000000;
        data.attachment = "http:asdaiosdjios.com";

        Inertia.post(EndpointRoute.CreateFPKK, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    return (
        <>
            <Main
                title="Tambah FPKK"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar FPKK", href: Route.FPKK },
                    { label: "Tambah FPKK", href: Route.CreateFPKK },
                ]}
            >
                <ContainerForm title="Tambah FPKK">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                    >
                        <ControlledTextInput
                            control={control}
                            name="fpkk_number"
                            label="Nomor"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Nomor"
                            disabled={isLoading}
                        />

                        <ControlledSelectInput
                            showSearch
                            name="proposal_id"
                            label="Nomor Proposal"
                            placeholder="Pilih"
                            optionFilterProp="children"
                            control={control}
                            options={dummyProposalNumber}
                        />

                        <Row gutter={10}>
                            <Col span={12}>
                                <FileInfo
                                    label="Lampiran Assessment"
                                    title="FSA_Form 1_rev_0.pdf"
                                />
                            </Col>

                            <Col span={12}>
                                <FileInfo
                                    label="Lampiran Memo Penyaluran"
                                    title="FSA_Form 1_rev_0.pdf"
                                />
                            </Col>
                        </Row>

                        <ControlledTextInput
                            control={control}
                            name="activity_name"
                            label="Nama Kegiatan"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Nama Kegiatan"
                            disabled={isLoading}
                        />

                        <ControlledTextAreaInput
                            control={control}
                            name="activity_description"
                            label="Uraian Kegiatan"
                            placeholder="Masukkan Uraian Kegiatan"
                            disabled={isLoading}
                            labelCol={{ xs: 24 }}
                        />

                        <Row gutter={10}>
                            <Col span={12}>
                                <ControlledSelectInput
                                    showSearch
                                    name="implementation_start_date"
                                    label="Mulai Pelaksanaan"
                                    placeholder="Mulai Pelaksanaan"
                                    optionFilterProp="children"
                                    control={control}
                                    options={dummyProposalNumber}
                                />
                            </Col>

                            <Col span={12}>
                                <ControlledSelectInput
                                    showSearch
                                    name="implementation_end_date"
                                    label="Selesai Pelaksanaan"
                                    placeholder="Selesai Pelaksanaan"
                                    optionFilterProp="children"
                                    control={control}
                                    options={dummyProposalNumber}
                                />
                            </Col>
                        </Row>

                        <ControlledFileInput
                            placeholder="Tambah File"
                            label="Lampiran FPKK"
                            control={control}
                            name="upload_file"
                            module="upload_file"
                            prefix="memo"
                            fileVersion={1}
                            labelCol={{ xs: 6 }}
                        />

                        <Row justify="start">
                            <Space>
                                <Button
                                    type="ghost"
                                    htmlType="submit"
                                    disabled={!isValid || isLoading}
                                >
                                    Simpan
                                </Button>
                                <Button type="primary">Kirim</Button>
                            </Space>
                        </Row>
                    </Form>
                </ContainerForm>
            </Main>
        </>
    );
};

export default CreatePage;
