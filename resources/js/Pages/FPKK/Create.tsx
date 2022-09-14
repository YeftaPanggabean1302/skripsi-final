import React from "react";
import { Button, Row, Form, Space, Col } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";

import { Main } from "@/Layouts/Main";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { Route, EndpointRoute } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { useServerError, setServerError } from "@/Utils/error";
import ContainerForm from "@/Components/Form/Components/Container";
import { TFormSectors } from "@/Modules/Sectors";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import FileInfo from "@/Components/Text/FileInfo";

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

const schema: yup.SchemaOf<TFormSectors> = yup.object().shape({
    name: yup.string().required("Field nama wajib diisi"),
    description: yup.string().required("Field keterangan wajib diisi"),
    year: yup.number().required("Field tahun wajib diisi"),
    budget_amount: yup.number().required("Field anggaran wajib diisi"),
    is_active: yup.boolean(),
});

const CreatePage = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TFormSectors>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        clearErrors();
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateSector, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(Route.Sectors);
    };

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
                            name="number"
                            label="Nomor"
                            labelCol={{ xs: 24 }}
                            placeholder="Masukkan Nomor"
                            disabled={isLoading}
                        />

                        <ControlledSelectInput
                            showSearch
                            name="proposal_number"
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
                            name="description"
                            label="Uraian Kegiatan"
                            placeholder="Masukkan Uraian Kegiatan"
                            disabled={isLoading}
                            labelCol={{ xs: 24 }}
                        />

                        <Row gutter={10}>
                            <Col span={12}>
                                <ControlledSelectInput
                                    showSearch
                                    name="mulai_pelaksanaan"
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
                                    name="selesai_pelaksanaan"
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
