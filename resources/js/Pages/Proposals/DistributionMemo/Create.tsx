import React from "react";
import { Button, Row, Form, Space, Col } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { TDataFormProposal } from "@/Modules/Proposals";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";

const Create = () => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TDataFormProposal>({
        mode: "onChange",
    });

    // const onSubmit = handleSubmit((data) => {
    //     clearErrors();
    //     setIsLoading(true);
    //     Inertia.post(`${EndpointRoute.CreateProposal}`, data, {
    //         onFinish: () => {
    //             setIsLoading(false);
    //         },
    //     });
    // });

    return (
        <>
            <Main
                title="Memo Penyaluran"
                breadcrumbs={[
                    { label: "Memo Penyaluran", href: Route.DistributionMemo },
                    { label: "Tambah Memo Penyaluran", href: null },
                ]}
            >
                <Container title="Tambah Proposal">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        // onFinish={onSubmit}
                        layout="vertical"
                    >
                        <ControlledTextInput
                            control={control}
                            name="proposal_number"
                            label="No Proposal"
                            labelCol={{ xs: 24 }}
                            placeholder="Nomor Proposal"
                            disabled={isLoading}
                        />

                        <Row gutter={[16, 24]}>
                            <Col className="gutter-row" span={12}>
                                {/* https://ant.design/components/select/#components-select-demo-search-box */}
                                {/* <ControlledSelectInput
                                    name="sector_id"
                                    label="Pilih Sektor"
                                    control={control}
                                    placeholder="Pilih Sektor"
                                    options={sectorOptions}
                                    disabled={isLoading}
                                    onSearch={handleSectorOptions}
                                    showSearch
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                /> */}
                            </Col>
                            <Col className="gutter-row" span={12}>
                                <ControlledSelectInput
                                    name="stakeholderDepartment"
                                    label="Stakeholder"
                                    control={control}
                                    placeholder="Pilih Departemen Stakeholder"
                                    options={[]}
                                    disabled={isLoading}
                                    showSearch
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                />
                            </Col>
                        </Row>

                        <ControlledSelectInput
                            name="stakeholder_id"
                            label="Pengusul"
                            control={control}
                            placeholder="Pilih Pengusul Stakeholder"
                            options={[]}
                            disabled={isLoading}
                            showSearch
                            notFoundContent={null}
                            defaultActiveFirstOption={false}
                            filterOption={false}
                        />

                        <ControlledSelectInput
                            name="beneficiary_id"
                            label="Penerima Bantuan"
                            control={control}
                            placeholder="Pilih Penerima Bantuan"
                            options={[]}
                            disabled={isLoading}
                            showSearch
                            notFoundContent={null}
                            defaultActiveFirstOption={false}
                            filterOption={false}
                        />

                        <ControlledTextInput
                            control={control}
                            name="title"
                            label="Judul Proposal"
                            labelCol={{ xs: 24 }}
                            placeholder="Judul Proposal"
                            disabled={isLoading}
                        />

                        {/* <ControlledSelectInput
                            name="type"
                            label="Tipe Proposal"
                            control={control}
                            placeholder="Tipe Proposal"
                            options={proposal_types}
                            disabled={isLoading}
                            defaultActiveFirstOption={false}
                        /> */}

                        <ControlledTextAreaInput
                            control={control}
                            name="description"
                            label="Rincian Kegiatan"
                            labelCol={{ xs: 24 }}
                            placeholder="Rincian Kegiatan"
                            disabled={isLoading}
                        />

                        <ControlledTextInput
                            control={control}
                            name="number_of_beneficary"
                            label="Jumlah Penerima Manfaat"
                            labelCol={{ xs: 24 }}
                            placeholder="Jumlah Penerima Manfaat"
                            disabled={isLoading}
                            type="number"
                        />
                        {/* 
                        <ControlledSelectInput
                            name="location_id"
                            label="Wilayah (Provinsi/Desa/Kecamatan/Kota/Kode Pos)"
                            control={control}
                            placeholder="Wilayah"
                            options={locationOptions}
                            disabled={isLoading}
                            onSearch={handleLocationOptions}
                            showSearch
                            notFoundContent={null}
                            defaultActiveFirstOption={false}
                            filterOption={false}
                        /> */}

                        <ControlledTextInput
                            control={control}
                            name="proposed_budget"
                            label="Anggaran Usulan"
                            labelCol={{ xs: 24 }}
                            placeholder="Anggaran Usulan"
                            disabled={isLoading}
                            type="number"
                        />

                        {/* <ControlledCheckboxInput
                            label="Memerlukan survey"
                            control={control}
                            name="need_a_survey"
                        /> */}

                        <Row justify="start">
                            <Space>
                                {/* <Button type="ghost" onClick={handleCancel}>
                                    Batalkan
                                </Button>
                                <Button
                                    type="dashed"
                                    htmlType="button"
                                    disabled={!isValid}
                                    loading={isDraft && isLoading}
                                    onClick={() => {
                                        handleIsDraftButton();
                                    }}
                                >
                                    Draft
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid}
                                    loading={!isDraft && isLoading}
                                >
                                    Kirim
                                </Button> */}
                            </Space>
                        </Row>
                    </Form>
                </Container>
            </Main>
        </>
    );
};

export default Create;
