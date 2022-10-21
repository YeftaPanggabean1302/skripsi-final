import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { pdfFileType, useLoading } from "@/Modules/Common";
import {
    TFormProgramMonitoring,
    TPropsEditProgramMonitoring,
} from "@/Modules/ProgramMonitoring";
import { setServerError, useServerError } from "@/Utils/error";
import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import Axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const schema: yup.SchemaOf<TFormProgramMonitoring> = yup.object().shape({
    proposal_id: yup.number().required("Field Proposal wajib dipilih"),
    upload_file: yup.string().required("Field Lampiran wajib diisi"),
    progress: yup.string().required("Field Lampiran wajib diisi"),
    company_name: yup.string(),
    location: yup.string(),
    proposal_title: yup.string(),
    user_name: yup.string(),
});

const Edit = (props: TPropsEditProgramMonitoring) => {
    const { isLoading, setIsLoading } = useLoading();
    const { data, user } = props;
    const [proposals, setProposals] = React.useState([
        {
            label: `${props.data.proposal_number} - ${props.data.proposal_title}`,
            value: props.data.proposal_id,
        },
    ]);
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        watch,
        formState: { isValid },
    } = useForm<TFormProgramMonitoring>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            company_name: data?.beneficiary_company_name,
            location: `Desa ${data?.locations?.village} Kecamatan ${data?.locations?.district}, ${data?.locations?.city}, Provinsi ${data?.locations?.province}`,
            progress: data?.progress,
            proposal_id: data?.proposal_id,
            proposal_title: `${data?.proposal_number} - ${data?.proposal_title}`,
            upload_file: data?.attachments?.upload_file,
            user_name: user?.info?.name,
        },
    });

    const handleSave = handleSubmit((programMonitoring) => {
        setIsLoading(true);

        Inertia.put(
            `${EndpointRoute.UpdateProgramMonitoring}/${data?.id}`,
            programMonitoring,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleSearchProposal = (keyword?: string) => {
        Axios.post(`${EndpointRoute.SelectOptionProposalProgramMonitoring}`, {
            keyword: keyword,
            columns: "proposal_number",
        }).then((res) => {
            const listProposal = res.data.data;
            const indexProposal = res.data.data.findIndex(
                (proposal) => proposal == props.data.proposal_id,
            );
            if (!(indexProposal >= 0)) {
                listProposal.push({
                    label: `${props.data.proposal_number} - ${props.data.proposal_title}`,
                    value: props.data.proposal_id,
                });
            }
            setProposals(listProposal);
        });
    };

    const handleCancel = () => {
        Inertia.visit(`${Route.ProgramMonitoring}/${data?.id}`);
    };

    React.useEffect(() => {
        form.setFieldsValue({
            company_name: data?.beneficiary_company_name,
            location: `Desa ${data?.locations?.village} Kecamatan ${data?.locations?.district}, ${data?.locations?.city}, Provinsi ${data?.locations?.province}`,
            progress: data?.progress,
            proposal_id: data?.proposal_id,
            proposal_title: `${data?.proposal_number} - ${data?.proposal_title}`,
            upload_file: data?.attachments?.upload_file,
            user_name: user?.info?.name,
        });
        handleSearchProposal();
    }, []);

    React.useEffect(() => {
        if (watch("proposal_id")) {
            Axios.post(EndpointRoute.AutoFieldDetailProposalProgramMonitoring, {
                proposal_id: watch("proposal_id"),
            }).then((res) => {
                const data = res.data?.data;
                form.setFieldsValue({
                    company_name: data.beneficiary_company_name,
                    proposal_title: data.proposal_name,
                    location: `Desa ${data?.locations?.village} Kecamatan ${data?.locations?.district}, ${data?.locations?.city}, Provinsi ${data?.locations?.province}`,
                    user_name: props.user.info.name,
                });
            });
        }
    }, [watch("proposal_id")]);

    return (
        <>
            <Main
                title="Pemantauan Program"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    {
                        label: "Daftar Pemantauan Program TJSL",
                        href: Route.ProgramMonitoring,
                    },
                    {
                        label: "Detail Pemantauan Program TJSL",
                        href: `${Route.ProgramMonitoring}/${data?.id}`,
                    },
                    { label: "Edit Pemantauan Program TJSL", href: null },
                ]}
            >
                <Form
                    colon={false}
                    style={{ width: "100%", marginTop: "20px" }}
                    layout="vertical"
                    form={form}
                >
                    <BoxContainer
                        title={
                            <Typography.Title
                                level={5}
                                style={{
                                    color: "#01058A",
                                }}
                            >
                                Edit Pemantauan Program TJSL
                            </Typography.Title>
                        }
                    >
                        <Container>
                            <Row gutter={30} justify="center">
                                <Col span={12}>
                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledSelectInput
                                                control={control}
                                                name="proposal_id"
                                                label="No Proposal"
                                                placeholder="Pilih"
                                                options={proposals}
                                            />
                                        </Col>
                                    </Row>

                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="proposal_title"
                                                label="Judul Proposal"
                                                placeholder="Masukkan Judul Proposal"
                                                disabled
                                            />
                                        </Col>
                                    </Row>

                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="company_name"
                                                label="Penerima Bantuan"
                                                placeholder="Masukkan Penerima Bantuan"
                                                disabled
                                            />
                                        </Col>
                                    </Row>

                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="user_name"
                                                label="Pembuat Laporan"
                                                placeholder="Masukkan Pembuat Laporan"
                                                disabled
                                            />
                                        </Col>
                                    </Row>

                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextAreaInput
                                                control={control}
                                                name="location"
                                                label="Lokasi Bantuan"
                                                placeholder="Masukkan Lokasi Bantuan"
                                                disabled
                                            />
                                        </Col>
                                    </Row>

                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledTextInput
                                                control={control}
                                                name="progress"
                                                label="Prosentase Progres Program TJSL "
                                                placeholder="Masukkan Prosentase Progres Program TJSL *"
                                            />
                                        </Col>
                                    </Row>

                                    <Row justify="start">
                                        <Col md={{ span: 24 }}>
                                            <ControlledFileInput
                                                placeholder="Tambah File"
                                                label="Lampiran Laporan Pemantauan"
                                                control={control}
                                                name="upload_file"
                                                labelCol={{ xs: 24 }}
                                                module="program-monitoring"
                                                prefix="programMonitoring"
                                                fileVersion={1}
                                                accept={pdfFileType}
                                                defaultFileList={[
                                                    {
                                                        uid: data?.proposal_id.toString(),
                                                        name: data?.attachments
                                                            ?.upload_file,
                                                        fileName:
                                                            data?.attachments
                                                                ?.upload_file,
                                                        status: "done",
                                                        url: data?.attachments
                                                            ?.upload_file_url,
                                                    },
                                                ]}
                                            />
                                        </Col>
                                    </Row>

                                    <Space direction="horizontal">
                                        <Button
                                            type="ghost"
                                            disabled={isLoading}
                                            onClick={handleCancel}
                                        >
                                            Kembali
                                        </Button>

                                        <Button
                                            loading={isLoading}
                                            disabled={!isValid}
                                            type="primary"
                                            onClick={handleSave}
                                        >
                                            Kirim
                                        </Button>
                                    </Space>
                                </Col>
                            </Row>
                        </Container>
                    </BoxContainer>
                </Form>
            </Main>
        </>
    );
};

export default Edit;
