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
import Axios from "axios";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { TDataUser } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const schema: yup.SchemaOf<TDataFormProposal> = yup.object().shape({
    proposal_number: yup.string().required("Field nomor proposal wajib diisi"),
    sector_id: yup.number().required("Field sektor wajib diisi"),
    location_id: yup.number().required("Field lokasi wajib diisi"),
    stakeholder_id: yup.number().nullable(),
    beneficiary_id: yup.number().required("Field penerima bantuan wajib diisi"),
    stakeholder_department: yup.string().nullable(),
    title: yup.string().required("Field judul proposal wajib diisi"),
    type: yup.string().required("Field tipe proposal wajib diisi"),
    description: yup.string().required("Field rincian kegiatan wajib diisi"),
    number_of_beneficiary: yup
        .number()
        .required("Field penerima manfaat wajib diisi"),
    proposed_budget: yup.number().required("Field anggaran usulan wajib diisi"),
    need_a_survey: yup.boolean(),
});

type TPropsCreatePage = {
    proposal_types: [];
    user: {
        info: TDataUser;
    };
};

const Create = (props: TPropsCreatePage) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { proposal_types } = props;
    const { permissions } = props.user.info.role;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [sectorOptions, setSectorOptions] = React.useState([]);
    const [locationOptions, setLocationOptions] = React.useState([]);
    const [departmentOptions, setDepartmentOptions] = React.useState([]);
    const [proposerOptions, setProposerOptions] = React.useState([]);
    const [beneficiaryOptions, setBeneficiaryOptions] = React.useState([]);
    const [isDraft, setIsDraft] = React.useState(false);

    const isHasPermissionCreate = checkPermission(
        permissions,
        Permission.tambahProposal,
    );

    const {
        handleSubmit,
        control,
        setError,
        watch,
        getValues,
        formState: { isValid },
    } = useForm<TDataFormProposal>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        Inertia.post(
            EndpointRoute.CreateProposal,
            {
                ...data,
                need_a_survey:
                    data.type === "TJSL" ? data.need_a_survey : false,
                is_draft: isDraft,
            },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    useDidUpdateEffect(() => {
        onSubmit();
    }, [isDraft]);

    const handleIsDraftButton = () => {
        setIsDraft(true);
    };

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
                setSectorOptions(res.data.data);
            });
        }
    };

    const handleLocationOptions = (keyword: string) => {
        if (keyword.length > 2) {
            Axios.post(`${EndpointRoute.SelectOptionsLocation}`, {
                keyword: keyword,
                columns: "province,village,district,city,postal_code",
            }).then((res) => {
                setLocationOptions(res.data.data);
            });
        }
    };

    const handleBeneficiaryOptions = (keyword: string) => {
        if (keyword.length > 2) {
            Axios.post(`${EndpointRoute.SelectOptionsBeneficiary}`, {
                keyword: keyword,
            }).then((res) => {
                setBeneficiaryOptions(res.data.data);
            });
        }
    };

    const handleStakeholderInstitutionOptions = (keyword: string) => {
        if (keyword.length > 2) {
            Axios.post(`${EndpointRoute.SelectOptionsStakeholders}`, {
                keyword: keyword,
                columns: "institution",
            }).then((res) => {
                setDepartmentOptions(res.data.data);
            });
        }
    };

    const handleStakeholderProposerOptions = (keyword: string) => {
        Axios.post(`${EndpointRoute.SelectOptionsStakeholderProposers}`, {
            keyword: keyword,
            condition_column: "institution",
            condition_value: getValues("stakeholder_department"),
        }).then((res) => {
            setProposerOptions(res.data.data);
        });
    };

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
                        disabled={!isHasPermissionCreate}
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
                                    name="beneficiary_id"
                                    label="Penerima Bantuan"
                                    control={control}
                                    placeholder="Pilih Penerima Bantuan"
                                    options={beneficiaryOptions}
                                    disabled={isLoading}
                                    onSearch={handleBeneficiaryOptions}
                                    showSearch
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                />
                            </Col>
                        </Row>

                        <Row gutter={[16, 24]}>
                            <Col className="gutter-row" span={12}>
                                <ControlledSelectInput
                                    name="stakeholder_department"
                                    label="Stakeholder Institusi"
                                    control={control}
                                    placeholder="Pilih Stakeholder Institusi"
                                    onSearch={
                                        handleStakeholderInstitutionOptions
                                    }
                                    options={departmentOptions}
                                    disabled={isLoading}
                                    showSearch
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                />
                            </Col>
                            <Col className="gutter-row" span={12}>
                                <ControlledSelectInput
                                    name="stakeholder_id"
                                    label="Stakeholder Pengusul"
                                    control={control}
                                    placeholder="Pilih Stakeholder Pengusul"
                                    onSearch={handleStakeholderProposerOptions}
                                    options={proposerOptions}
                                    disabled={isLoading}
                                    showSearch
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                />
                            </Col>
                        </Row>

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
                            options={proposal_types}
                            disabled={isLoading}
                            defaultActiveFirstOption={false}
                        />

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
                            name="number_of_beneficiary"
                            label="Jumlah Penerima Manfaat"
                            labelCol={{ xs: 24 }}
                            placeholder="Jumlah Penerima Manfaat"
                            disabled={isLoading}
                            type="number"
                        />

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

                        {watch("type") === "TJSL" && (
                            <ControlledCheckboxInput
                                label="Memerlukan survey"
                                control={control}
                                name="need_a_survey"
                            />
                        )}

                        <Row justify="start">
                            <Space>
                                <Button type="ghost" onClick={handleCancel}>
                                    Batalkan
                                </Button>
                                {isHasPermissionCreate && (
                                    <>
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
                                        </Button>
                                    </>
                                )}
                            </Space>
                        </Row>
                    </Form>
                </Container>
            </Main>
        </>
    );
};

export default Create;
