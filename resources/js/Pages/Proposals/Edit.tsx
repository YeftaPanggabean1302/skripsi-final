import React, { useEffect } from "react";
import {
    Button,
    Row,
    Form,
    Space,
    Col,
    InputNumber,
    Checkbox,
    Select,
    Input,
    notification,
} from "antd";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import {
    EProposalPhaseType,
    EProposalStatus,
    TDataEditProposal,
    TDataFormProposal,
} from "@/Modules/Proposals";
import { TSelectOption, useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useServerFormError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Axios from "axios";
import {
    anyComma,
    checkPermission,
    createYupSync,
    each3Digits,
} from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { TDataUser } from "@/Modules/User";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import NProgress from "nprogress";

const schema: yup.SchemaOf<TDataFormProposal> = yup.object().shape({
    proposal_number: yup.string().required("Field nomor proposal wajib diisi"),
    sector_id: yup.number().nullable().required("Field sektor wajib diisi"),
    location_id: yup.number().nullable().required("Field lokasi wajib diisi"),
    region: yup
        .string()
        .nullable()
        .required("Field wilayah bagian wajib diisi"),
    stakeholder_id: yup
        .number()
        .nullable()
        .required("Field nama pengusul wajib diisi"),
    beneficiary_id: yup
        .number()
        .nullable()
        .required("Field penerima bantuan wajib diisi"),
    stakeholder_department: yup
        .string()
        .nullable()
        .required("Field stakeholder wajib diisi"),
    title: yup.string().required("Field judul proposal wajib diisi"),
    type: yup.string().required("Field tipe proposal wajib diisi"),
    description: yup.string().required("Field rincian kegiatan wajib diisi"),
    number_of_beneficiary: yup
        .number()
        .nullable()
        .required("Field penerima manfaat wajib diisi"),
    proposed_budget: yup
        .number()
        .nullable()
        .required("Field anggaran usulan wajib diisi"),
    need_a_survey: yup.boolean(),
});

const yupSync = createYupSync(schema);

type TPropsCreatePage = {
    data: TDataEditProposal;
    proposal_types: TSelectOption[];
    region_options: TSelectOption[];
    user: {
        info: TDataUser;
    };
};

const getStatus = (record: TDataEditProposal): string => {
    switch (record.status) {
        case EProposalPhaseType.FSA:
            return EProposalPhaseType.DONE;

        case EProposalPhaseType.SURVEY:
            return EProposalPhaseType.DONE;

        case EProposalPhaseType.ASSESSMENT:
            return EProposalPhaseType.DONE;

        case EProposalPhaseType.DONE:
            return EProposalStatus.Done;

        default:
            return EProposalStatus.Draft;
    }
};

const Edit = (props: TPropsCreatePage) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, proposal_types, region_options } = props;
    const { permissions } = props.user.info.role;

    const { isLoading, setIsLoading } = useLoading();

    const [form] = Form.useForm();
    const [sectorOptions, setSectorOptions] = React.useState([
        { value: data.sector_id, label: data.sector_name },
    ]);
    const [locationOptions, setLocationOptions] = React.useState([
        { value: data.location_id, label: data.location_name },
    ]);
    const [departmentOptions, setDepartmentOptions] = React.useState([]);
    const [proposerOptions, setProposerOptions] = React.useState([
        { value: data.stakeholder_id, label: data.stakeholder_proposer },
    ]);
    const [beneficiaryOptions, setBeneficiaryOptions] = React.useState([
        {
            value: data.beneficiary_id,
            label: data.beneficiary_company_name,
        },
    ]);

    const watchType = Form.useWatch("type", form);

    const isHasPermissionEdit = checkPermission(
        permissions,
        Permission.editProposal,
    );

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.put(
            `${EndpointRoute.UpdateProposal}/${props.data.id}`,
            {
                ...data,
                need_a_survey:
                    data.type === "TJSL" ? data.need_a_survey : false,
                is_done: EProposalPhaseType.DONE === props.data.status,
            },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
                onError: (err) => {
                    setIsLoading(false);
                    notification["error"]({
                        message: "Error",
                        description: err.message,
                    });
                },
            },
        );
    };

    const handleDraft = async (isAutosave = false) => {
        if (!isAutosave) {
            await form.validateFields();
            setIsLoading(true);

            const data = form.getFieldsValue();

            await Inertia.put(
                `${EndpointRoute.UpdateProposal}/${props.data.id}`,
                {
                    ...data,
                    need_a_survey:
                        data.type === "TJSL" ? data.need_a_survey : false,
                    is_draft: true,
                },
                {
                    onFinish: () => {
                        setIsLoading(false);
                    },
                    onError: (err) => {
                        setIsLoading(false);
                        notification["error"]({
                            message: "Error",
                            description: err.message,
                        });
                    },
                },
            );
        } else {
            NProgress.start();
            setIsLoading(true);
            const data = form.getFieldsValue();

            await Axios.post(
                `${EndpointRoute.CreateProposalAutosave}/${props.data.id}`,
                {
                    ...data,
                    need_a_survey:
                        data.type === "TJSL" ? data.need_a_survey : false,
                    is_draft: true,
                },
            )
                .then(() => {
                    NProgress.done();
                    setIsLoading(false);
                })
                .catch((err) => {
                    NProgress.done();
                    setIsLoading(false);
                    notification["error"]({
                        message: "Error",
                        description: err.message,
                    });
                });
        }
    };

    // Handle Server Validation Errors
    useServerFormError(form);

    const handleCancel = () => {
        Inertia.replace(`${Route.Proposals}/${data.id}`);
    };

    const handleSectorOptions = (keyword: string) => {
        Axios.post(`${EndpointRoute.SelectOptionsSector}`, {
            keyword: keyword,
            condition_column: "is_active",
            condition_value: "1",
        }).then((res) => {
            setSectorOptions(res.data.data);
        });
    };

    const handleLocationOptions = (keyword: string) => {
        Axios.post(`${EndpointRoute.SelectOptionsLocation}`, {
            keyword: keyword,
            columns: "province,village,district,city,postal_code",
        }).then((res) => {
            setLocationOptions(res.data.data);
        });
    };

    const handleGetRegionByLocation = (locationId: number) => {
        Axios.post(`${EndpointRoute.AutoFieldRegionByLocation}`, {
            location_id: locationId,
        }).then((res) => {
            form.setFieldsValue({
                region: res.data?.data?.region,
            });
        });
    };

    const handleBeneficiaryOptions = (keyword: string) => {
        Axios.post(`${EndpointRoute.SelectOptionsBeneficiary}`, {
            keyword: keyword,
        }).then((res) => {
            setBeneficiaryOptions(res.data.data);
        });
    };

    const handleStakeholderInstitutionOptions = (keyword: string) => {
        Axios.post(`${EndpointRoute.SelectOptionsStakeholders}`, {
            keyword: keyword,
            columns: "institution",
        }).then((res) => {
            setDepartmentOptions(res.data.data);
        });
    };

    const handleStakeholderProposerOptions = (keyword: string) => {
        Axios.post(`${EndpointRoute.SelectOptionsStakeholderProposers}`, {
            keyword: keyword,
            condition_column: "institution",
            condition_value: form.getFieldValue("stakeholder_department"),
        }).then((res) => {
            setProposerOptions(res.data.data);
        });
    };

    useEffect(() => {
        handleSectorOptions("");
        handleLocationOptions("");
        handleBeneficiaryOptions("");
        handleStakeholderInstitutionOptions("");
        handleStakeholderProposerOptions("");
        handleGetRegionByLocation(data.location_id);
    }, []);

    return (
        <>
            <Main title="Edit Proposal">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar Proposal", href: Route.Proposals },
                        {
                            label: "Detail Proposal",
                            href: `${Route.Proposals}/${data.id}`,
                        },
                        { label: "Edit Proposal", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        disabled={isLoading}
                        initialValues={{
                            proposal_number: data.proposal_number,
                            sector_id: data.sector_id,
                            region: data.region,
                            location_id: data.location_id,
                            stakeholder_id: data.stakeholder_id,
                            beneficiary_id: data.beneficiary_id,
                            stakeholder_department:
                                data.stakeholder_institution,
                            title: data.title,
                            type: data.type,
                            description: data.description,
                            number_of_beneficiary: data.number_of_beneficiary,
                            proposed_budget: data.proposed_budget,
                            need_a_survey: data.need_a_survey,
                        }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <ZenContainer title="Edit Proposal">
                            <Form.Item
                                rules={[yupSync("proposal_number")]}
                                name="proposal_number"
                                label="No Proposal"
                                required
                            >
                                <Input placeholder="Nomor Proposal" readOnly />
                            </Form.Item>

                            <Row gutter={16}>
                                <Col span={24} lg={12}>
                                    <Form.Item
                                        rules={[yupSync("sector_id")]}
                                        name="sector_id"
                                        label="Pilih Sektor"
                                        required
                                    >
                                        <Select
                                            placeholder="Pilih Sektor"
                                            options={sectorOptions}
                                            onSearch={handleSectorOptions}
                                            showSearch
                                            notFoundContent={null}
                                            defaultActiveFirstOption={false}
                                            filterOption={false}
                                            disabled={
                                                props.data.status ===
                                                EProposalPhaseType.DONE
                                            }
                                            onChange={() => handleDraft(true)}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={24} lg={12}>
                                    <Form.Item
                                        rules={[yupSync("beneficiary_id")]}
                                        name="beneficiary_id"
                                        label="Penerima Bantuan"
                                        required
                                    >
                                        <Select
                                            placeholder="Pilih Penerima Bantuan"
                                            options={beneficiaryOptions}
                                            onSearch={handleBeneficiaryOptions}
                                            showSearch
                                            notFoundContent={null}
                                            defaultActiveFirstOption={false}
                                            filterOption={false}
                                            disabled={
                                                props.data.status ===
                                                EProposalPhaseType.DONE
                                            }
                                            onChange={() => handleDraft(true)}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={[16, 24]}>
                                <Col span={24} lg={12}>
                                    <Form.Item
                                        rules={[
                                            yupSync("stakeholder_department"),
                                        ]}
                                        name="stakeholder_department"
                                        label="Stakeholder"
                                    >
                                        <Select
                                            placeholder="Pilih Stakeholder"
                                            onSearch={
                                                handleStakeholderInstitutionOptions
                                            }
                                            onSelect={() => {
                                                form.setFieldsValue({
                                                    stakeholder_id: undefined,
                                                });
                                                setProposerOptions([]);
                                                handleStakeholderProposerOptions(
                                                    "",
                                                );
                                            }}
                                            options={departmentOptions}
                                            showSearch
                                            notFoundContent={null}
                                            defaultActiveFirstOption={false}
                                            filterOption={false}
                                            disabled={
                                                props.data.status ===
                                                EProposalPhaseType.DONE
                                            }
                                            onChange={() => handleDraft(true)}
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={24} lg={12}>
                                    <Form.Item
                                        rules={[yupSync("stakeholder_id")]}
                                        name="stakeholder_id"
                                        label="Nama Pengusul"
                                    >
                                        <Select
                                            placeholder="Pilih Nama Pengusul"
                                            onSearch={
                                                handleStakeholderProposerOptions
                                            }
                                            options={proposerOptions}
                                            showSearch
                                            notFoundContent={null}
                                            defaultActiveFirstOption={false}
                                            filterOption={false}
                                            disabled={
                                                props.data.status ===
                                                EProposalPhaseType.DONE
                                            }
                                            onChange={() => handleDraft(true)}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item
                                rules={[yupSync("title")]}
                                name="title"
                                label="Judul Proposal"
                                required
                            >
                                <Input
                                    placeholder="Judul Proposal"
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("type")]}
                                name="type"
                                label="Tipe Proposal"
                                required
                            >
                                <Select
                                    placeholder="Tipe Proposal"
                                    options={proposal_types}
                                    defaultActiveFirstOption={false}
                                    onChange={() => handleDraft(true)}
                                    disabled={
                                        getStatus(props.data) !==
                                        EProposalStatus.Draft
                                    }
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("description")]}
                                name="description"
                                label="Rincian Kegiatan"
                                required
                            >
                                <Input.TextArea
                                    placeholder="Rincian Kegiatan"
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("number_of_beneficiary")]}
                                name="number_of_beneficiary"
                                label="Jumlah Penerima Manfaat"
                                required
                            >
                                <InputNumber
                                    placeholder="Jumlah Penerima Manfaat"
                                    style={{ width: "100%" }}
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("location_id")]}
                                name="location_id"
                                label="Wilayah (Provinsi/Desa/Kecamatan/Kota/Kode Pos)"
                                required
                            >
                                <Select
                                    placeholder="Wilayah"
                                    options={locationOptions}
                                    onSearch={handleLocationOptions}
                                    showSearch
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                    onChange={(values) => {
                                        handleGetRegionByLocation(values);
                                        handleDraft(true);
                                    }}
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("region")]}
                                name="region"
                                label="Wilayah Bagian"
                                required
                            >
                                <Select
                                    placeholder="Wilayah bagian"
                                    options={region_options}
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("proposed_budget")]}
                                name="proposed_budget"
                                label="Anggaran Usulan"
                                required
                            >
                                <InputNumber
                                    style={{ width: "100%" }}
                                    placeholder="Anggaran Usulan"
                                    formatter={(value) =>
                                        `${value}`?.replace(each3Digits, ".")
                                    }
                                    parser={(value) =>
                                        value?.replace(anyComma, "")
                                    }
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>

                            {watchType === "TJSL" && (
                                <Form.Item
                                    rules={[yupSync("need_a_survey")]}
                                    name="need_a_survey"
                                    valuePropName="checked"
                                >
                                    <Checkbox
                                        onChange={() => handleDraft(true)}
                                        disabled={
                                            getStatus(props.data) !==
                                            EProposalStatus.Draft
                                        }
                                    >
                                        Memerlukan survey
                                    </Checkbox>
                                </Form.Item>
                            )}

                            <Row justify="start">
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Batal
                                    </Button>
                                    {isHasPermissionEdit && (
                                        <>
                                            {props.data.status !==
                                                EProposalPhaseType.DONE && (
                                                <Button
                                                    type="dashed"
                                                    htmlType="button"
                                                    loading={isLoading}
                                                    onClick={() =>
                                                        handleDraft()
                                                    }
                                                >
                                                    Draft
                                                </Button>
                                            )}
                                            <Button
                                                type="primary"
                                                htmlType="submit"
                                                loading={isLoading}
                                            >
                                                Kirim
                                            </Button>
                                        </>
                                    )}
                                </Space>
                            </Row>
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default Edit;
