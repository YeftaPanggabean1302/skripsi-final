import React, { useState } from "react";
import { Button, Row, Form, Space, Col, Checkbox } from "antd";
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
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TDataSector } from "@/Modules/Sectors";
import { TDataLocation } from "@/Modules/Locations";
import { TDataStakeholder } from "@/Modules/Stakeholders";
import { TDataBeneficiary } from "@/Modules/Beneficiaries";
import Axios from "axios";
import TextAreaInput from "@/Components/Form/Inputs/TextAreaInput";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";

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
    description: yup.string().nullable(),
    number_of_beneficary: yup.number(),
    proposed_budget: yup.number().required("Field anggaran usulan wajib diisi"),
    approved_budget: yup.number(),
    need_a_survey: yup.boolean(),
});

type TPropsCreatePage = {
    // sectors: TDataSector[];
    stakeholder_departements: TDataStakeholder[];
    stakeholder_proposers: TDataStakeholder[];
    beneficiary_company_name: TDataBeneficiary[];
    // location_provinces: TDataLocation[];
};

const Create = (props: TPropsCreatePage) => {
    const {
        // sectors,
        stakeholder_departements,
        stakeholder_proposers,
        beneficiary_company_name,
        // location_provinces,
    } = props;

    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [data, setData] = useState([]);
    const [value, setValue] = useState();
    const [sectors, setSectors] = useState([]);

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
        if (keyword) {
            Axios.post(`${EndpointRoute.SelectOptionsSector}`, {
                keyword: keyword,
            }).then((res) => {
                setSectors(res.data.data);
            });
        }
    };

    const handleLocationOptions = (keyword) => {
        if (keyword) {
            const data = locations.filter((dt) => {
                return dt.label.includes(keyword);
            });
            setData(data);
        } else {
            setData([]);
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

    const stakeholderDepartmentOptions = React.useMemo<SelectOption[]>(() => {
        return stakeholder_departements.map((row) => {
            return {
                value: row.id,
                label: row.department,
            };
        });
    }, []);

    const stakeholderProposerOptions = React.useMemo<SelectOption[]>(() => {
        return stakeholder_proposers.map((row) => {
            return {
                value: row.id,
                label: row.propose,
            };
        });
    }, []);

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
                                    placeholder="Pilih Sektor"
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
                            options={data}
                            disabled={isLoading}
                            onSearch={handleLocationOptions}
                            showSearch
                            notFoundContent={null}
                            defaultActiveFirstOption={false}
                            filterOption={false}
                        />

                        <TextAreaInput
                            name="description"
                            label="Rincian Kegiatan"
                            placeholder="Rincian Kegiatan"
                            labelCol={{ xs: 24 }}
                            error={""}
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
                            placeholder="Wilayah"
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
                            name="proposed_budget"
                            label="Anggaran Usulan"
                            labelCol={{ xs: 24 }}
                            placeholder="Anggaran Usulan"
                            disabled={isLoading}
                            type="number"
                        />

                        <Form.Item>
                            <Checkbox name="need_a_survey" className="">
                                Memerlukan Survey
                            </Checkbox>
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
