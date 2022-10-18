import React from "react";
import { Button, Row, Form, Space, Col } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import { TDataEditProposal, TDataFormProposal } from "@/Modules/Proposals";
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
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { TDataUser } from "@/Modules/User";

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
    data: TDataEditProposal;
    proposal_types: [];
    user: {
        info: TDataUser;
    };
};

const Edit = (props: TPropsCreatePage) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, proposal_types } = props;
    const { permissions } = props.user.info.role;

    const { isLoading, setIsLoading } = useLoading();
    const [isDraftLoading, setIsDraftLoading] = React.useState(false);
    const [form] = Form.useForm();
    const [sectorOptions, setSectorOptions] = React.useState([]);
    const [locationOptions, setLocationOptions] = React.useState([]);
    const [departmentOptions, setDepartmentOptions] = React.useState([]);
    const [proposerOptions, setProposerOptions] = React.useState([]);
    const [beneficiaryOptions, setBeneficiaryOptions] = React.useState([]);

    const isHasPermissionEdit = checkPermission(
        permissions,
        Permission.editProposal,
    );

    const { handleSubmit, control, setError, watch, getValues } =
        useForm<TDataFormProposal>({
            mode: "onChange",
            resolver: yupResolver(schema),
            defaultValues: {
                proposal_number: data.proposal_number,
                sector_id: data.sector_id,
                location_id: data.location_id,
                stakeholder_id: data.stakeholder_id,
                beneficiary_id: data.beneficiary_id,
                stakeholder_department: data.stakeholder_institution,
                title: data.title,
                type: data.type,
                description: data.description,
                number_of_beneficiary: data.number_of_beneficiary,
                proposed_budget: data.proposed_budget,
                need_a_survey: data.need_a_survey,
            },
        });

    const onSubmit = handleSubmit((fData) => {
        setIsLoading(true);
        Inertia.put(
            `${EndpointRoute.UpdateProposal}/${data.id}`,
            {
                ...fData,
                need_a_survey:
                    fData.type === "TJSL" ? fData.need_a_survey : false,
            },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    const onSubmitDraft = handleSubmit((fData) => {
        setIsDraftLoading(true);
        Inertia.put(
            `${EndpointRoute.UpdateProposal}/${data.id}`,
            {
                ...fData,
                need_a_survey:
                    fData.type === "TJSL" ? fData.need_a_survey : false,
                is_draft: true,
            },
            {
                onFinish: () => {
                    setIsDraftLoading(false);
                },
            },
        );
    });

    React.useEffect(() => {
        setSectorOptions([{ value: data.sector_id, label: data.sector_name }]);
        setProposerOptions([
            { value: data.stakeholder_id, label: data.stakeholder_proposer },
        ]);
        setLocationOptions([
            { value: data.location_id, label: data.location_name },
        ]);
        setBeneficiaryOptions([
            {
                value: data.beneficiary_id,
                label: data.beneficiary_company_name,
            },
        ]);
    }, []);

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const handleCancel = () => {
        Inertia.replace(`${Route.Proposals}/${data.id}`);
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
                title="Edit Proposal"
                breadcrumbs={[
                    { label: "Daftar Proposal", href: Route.Proposals },
                    { label: "Edit", href: null },
                ]}
            >
                <Container title="Edit Proposal">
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
                            value={data.description}
                            initialValue={data.description}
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
                                {isHasPermissionEdit && (
                                    <>
                                        <Button
                                            type="dashed"
                                            htmlType="button"
                                            loading={isDraftLoading}
                                            onClick={onSubmitDraft}
                                        >
                                            Draft
                                        </Button>
                                        <Button
                                            type="primary"
                                            htmlType="button"
                                            loading={isLoading}
                                            onClick={onSubmit}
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

export default Edit;
