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
    TPropsCreateProgramMonitoring,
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

const Create = (props: TPropsCreateProgramMonitoring) => {
    const { isLoading, setIsLoading } = useLoading();
    const [proposals, setProposals] = React.useState([]);
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        watch,
        formState: { isValid },
    } = useForm<TFormProgramMonitoring>({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const handleSave = handleSubmit((data) => {
        setIsLoading(true);

        Inertia.post(EndpointRoute.CreateProgramMonitoring, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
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
            setProposals(res.data.data);
        });
    };

    const handleCancel = () => {
        Inertia.visit(Route.ProgramMonitoring);
    };

    React.useEffect(() => {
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
                    { label: "Tambah Pemantauan Program TJSL", href: null },
                ]}
            >
                <Form
                    form={form}
                    colon={false}
                    style={{ width: "100%", marginTop: "20px" }}
                    layout="vertical"
                >
                    <BoxContainer
                        title={
                            <Typography.Title
                                level={5}
                                style={{
                                    color: "#01058A",
                                }}
                            >
                                Tambah Pemantauan Program TJSL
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
                                                onSearch={handleSearchProposal}
                                                showSearch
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

export default Create;
