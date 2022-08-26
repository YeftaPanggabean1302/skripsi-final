import React, { useState } from "react";
import { Button, Row, Form, Space, Col, Checkbox } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import { TDataFormProposal } from "@/Modules/Proposals";
import { TSelectOption, useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TDataSector } from "@/Modules/Sectors";
import { TDataLocation } from "@/Modules/Locations";
import { TDataStakeholder } from "@/Modules/Stakeholders";
import { TDataBeneficiary } from "@/Modules/Beneficiaries";
import Axios from "axios";
import TextAreaInput from "@/Components/Form/Inputs/TextAreaInput";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";

// const sectors = [
//     { id: 1, label: "halo" },
//     { id: 2, label: "hola" },
//     { id: 3, label: "annyeong" },
//     { id: 4, label: "assalamu'allaikum" },
//     { id: 5, label: "hallo" },
//     { id: 6, label: "ciao" },
// ];

const locations = [
    { value: 1, label: "halo" },
    { value: 2, label: "hola" },
    { value: 3, label: "annyeong" },
    { value: 4, label: "assalamu'allaikum" },
    { value: 5, label: "hallo" },
    { value: 6, label: "ciao" },
];

const schema: yup.SchemaOf<TDataFormProposal> = yup.object().shape({
    proposal_number: yup.string().required("Field nomor proposal wajib diisi"),
    sector_id: yup.number().required("Field nomor proposal wajib diisi"),
    location_id: yup.number().required("Field nomor proposal wajib diisi"),
    stakeholder_id: yup.number().nullable(),
    beneficiary_id: yup.number().nullable(),
    stakeholderDepartment: yup.string().nullable(),
    title: yup.string().required("Field judul proposal wajib diisi"),
    type: yup.string().required("Field tipe proposal wajib diisi"),
    description: yup.string().required("Field deskripsi wajib diisi"),
    number_of_beneficary: yup.number(),
    proposed_budget: yup.number().required("Field anggaran usulan wajib diisi"),
    need_a_survey: yup
        .boolean()
        .required("Silakan di checklist memerlukan survey"),
});

type TPropsCreatePage = {
    proposal_types: [];
};

const Create = (props: TPropsCreatePage) => {
    const { proposal_types } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [data, setData] = useState([]);
    const [sectors, setSectors] = useState([]);
    const [locations, setLocations] = useState([]);

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
    } = useForm<TDataFormProposal>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        clearErrors();
        setIsLoading(true);
        Inertia.post(`${EndpointRoute.CreateProposal}`, data, {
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
        Inertia.replace(Route.Proposals);
    };

    const handleSectorOptions = (keyword: string) => {
        if (keyword.length > 2) {
            Axios.post(`${EndpointRoute.SelectOptionsSector}`, {
                keyword: keyword,
            }).then((res) => {
                setSectors(res.data.data);
            });
        }
    };

    const handleLocationOptions = (keyword) => {
        if (keyword.length > 2) {
            Axios.post(`${EndpointRoute.SelectOptionsLocation}`, {
                keyword: keyword,
            }).then((res) => {
                setLocations(res.data.data);
            });
        }
    };

    const sectorOptions = React.useMemo<SelectOption[]>(() => {
        return sectors.map((row) => {
            return {
                value: row.id,
                label: row.name,
            };
        });
    }, [sectors]);

    const locationOptions = React.useMemo<SelectOption[]>(() => {
        return locations.map((row) => {
            return {
                value: row.id,
                label: row.province,
            };
        });
    }, [locations]);

    const proposalTypeOptions = React.useMemo<SelectOption[]>(() => {
        return proposal_types.map((row) => {
            return {
                value: row,
                label: row,
            };
        });
    }, []);

    // const stakeholderDepartmentOptions = React.useMemo<SelectOption[]>(() => {
    //     return stakeholder_departements.map((row) => {
    //         return {
    //             value: row.id,
    //             label: row.department,
    //         };
    //     });
    // }, []);

    // const stakeholderProposerOptions = React.useMemo<SelectOption[]>(() => {
    //     return stakeholder_proposers.map((row) => {
    //         return {
    //             value: row.id,
    //             label: row.propose,
    //         };
    //     });
    // }, []);

    return (
        <>
            <Main
                title="Tambah Proposal"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    { label: "Tambah", href: null },
                ]}
            >
                <Container title="Tambah Proposal">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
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
                                <ControlledSelectInput
                                    name="sector_id"
                                    label="Pilih Sektor"
                                    control={control}
                                    placeholder="Masukkan lebih dari 2 karakter"
                                    options={sectorOptions}
                                    disabled={isLoading}
                                    onSearch={handleSectorOptions}
                                    showSearch
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                />
                            </Col>
                            <Col className="gutter-row" span={12}>
                                <ControlledSelectInput
                                    name="stakeholderDepartment"
                                    label="Stakeholder"
                                    control={control}
                                    placeholder="Pilih Departemen Stakeholder"
                                    options={data}
                                    disabled={isLoading}
                                    onSearch={handleLocationOptions}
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
                            options={data}
                            disabled={isLoading}
                            onSearch={handleLocationOptions}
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

                        <ControlledSelectInput
                            name="type"
                            label="Tipe Proposal"
                            control={control}
                            placeholder="Tipe Proposal"
                            options={proposalTypeOptions}
                            disabled={isLoading}
                        />

                        <ControlledTextAreaInput
                            name="description"
                            label="Rincian Kegiatan"
                            placeholder="Rincian Kegiatan"
                            labelCol={{ xs: 24 }}
                            control={control}
                        />

                        <ControlledTextInput
                            control={control}
                            name="number_of_beneficary"
                            label="Jumlah Penerima Manfaat"
                            labelCol={{ xs: 24 }}
                            placeholder="Jumlah Penerima Manfaat"
                            disabled={isLoading}
                        />

                        <ControlledSelectInput
                            name="location_id"
                            label="Wilayah"
                            control={control}
                            placeholder="Masukkan lebih dari 2 karakter"
                            options={locationOptions}
                            disabled={isLoading}
                            onSearch={handleLocationOptions}
                            showSearch
                            notFoundContent={null}
                            defaultActiveFirstOption={false}
                            filterOption={false}
                        />

                        <ControlledTextInput
                            control={control}
                            name="proposed_budget"
                            label="Anggaran Usulan"
                            labelCol={{ xs: 24 }}
                            placeholder="Anggaran Usulan"
                            disabled={isLoading}
                            type="number"
                        />

                        <Form.Item>
                            {/* <Checkbox name="need_a_survey" className="">
                                Memerlukan Survey
                            </Checkbox> */}
                            <ControlledCheckboxInput
                                label="Memerlukan Survey"
                                name="need_a_survey"
                                control={control}
                            />
                        </Form.Item>

                        <Row justify="start">
                            <Space>
                                <Button type="ghost" onClick={handleCancel}>
                                    Simpan
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid}
                                    loading={isLoading}
                                >
                                    Kirim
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
