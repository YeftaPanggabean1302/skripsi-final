import React from "react";
import { Button, Row, Form, Space, Col } from "antd";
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

const schema: yup.SchemaOf<TDataFormProposal> = yup.object().shape({
    proposal_number: yup.string().required("Field nomor proposal wajib diisi"),
    sector_id: yup.number().required("Field nomor proposal wajib diisi"),
    location_id: yup.number().required("Field nomor proposal wajib diisi"),

    stakeholder_id: yup.number().nullable(),
    beneficiary_id: yup.number().nullable(),

    // ini inputan nested, jika dipilih maka akan melakukan get data
    stakeholderDepartment: yup.string().nullable(),

    title: yup.string().required("Field judul proposal wajib diisi"),
    type: yup.string().required("Field tipe proposal wajib diisi"),
    description: yup.string().nullable(),
    number_of_beneficary: yup.number(),
    proposed_budget: yup.number().required("Field anggaran usulan wajib diisi"),
    approved_budget: yup
        .number()
        .required("Field anggaran disetujui wajib diisi"),
    need_a_survey: yup.boolean(),
});

type TPropsCreatePage = {
    sectors: TDataSector[];
    stakeholder_departements: TDataStakeholder[];
    stakeholder_proposers: TDataStakeholder[];
    beneficiary_company_name: TDataBeneficiary[];
    location_provinces: TDataLocation[];
};

const Create = (props: TPropsCreatePage) => {
    const {
        sectors,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        stakeholder_departements,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        stakeholder_proposers,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        beneficiary_company_name,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        location_provinces,
    } = props;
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

    const sectorOptions = React.useMemo<SelectOption[]>(() => {
        return sectors.map((row) => {
            return {
                value: row.id,
                label: row.name,
            };
        });
    }, []);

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

    // const beneficiaryCompanyNameOptions = React.useMemo<SelectOption[]>(() => {
    //     return beneficiary_company_name.map((row) => {
    //         return {
    //             value: row.id,
    //             label: row.company_name,
    //         };
    //     });
    // }, []);

    // const locationProvinceOptions = React.useMemo<SelectOption[]>(() => {
    //     return location_provinces.map((row) => {
    //         return {
    //             value: row.id,
    //             label: row.province,
    //         };
    //     });
    // }, []);

    // Axios.post('/components/select-options/sectors');
    // Axios.post('/components/select-options/locations');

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
                            label="Nomor Proposal"
                            labelCol={{ xs: 24 }}
                            placeholder="Nomor Proposal"
                            disabled={isLoading}
                        />

                        {/* https://ant.design/components/select/#components-select-demo-search-box */}
                        <ControlledSelectInput
                            name="sector_id"
                            label="Pilih Sektor"
                            control={control}
                            placeholder="Pilih Sektor"
                            options={sectorOptions}
                            disabled={isLoading}
                        />

                        {/* https://ant.design/components/select/#components-select-demo-search-box */}
                        <Row gutter={[16, 24]}>
                            <Col className="gutter-row" span={12}>
                                <ControlledSelectInput
                                    name="stakeholderDepartment"
                                    label="Pilih Departemen Stakeholder"
                                    control={control}
                                    placeholder="Pilih Departemen Stakeholder"
                                    options={stakeholderDepartmentOptions}
                                    disabled={isLoading}
                                />
                            </Col>
                            <Col className="gutter-row" span={12}>
                                <ControlledSelectInput
                                    name="stakeholder_id"
                                    label="Pilih Pengusul Stakeholder"
                                    control={control}
                                    placeholder="Pilih Pengusul Stakeholder"
                                    options={stakeholderProposerOptions}
                                    disabled={isLoading}
                                />
                            </Col>
                        </Row>

                        <Row justify="start">
                            <Space>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    disabled={!isValid || isLoading}
                                >
                                    Simpan
                                </Button>
                                <Button type="ghost" onClick={handleCancel}>
                                    Batalkan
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
