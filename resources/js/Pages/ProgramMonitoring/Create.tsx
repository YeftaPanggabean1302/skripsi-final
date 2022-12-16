import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { pdfFileType, useLoading } from "@/Modules/Common";
import {
    TFormProgramMonitoring,
    TPropsCreateProgramMonitoring,
} from "@/Modules/ProgramMonitoring";
import { useServerFormError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Col,
    Form,
    Input,
    InputNumber,
    Row,
    Select,
    Space,
    Typography,
} from "antd";
import Axios from "axios";
import React from "react";
import * as yup from "yup";

const schema: yup.SchemaOf<TFormProgramMonitoring> = yup.object().shape({
    proposal_id: yup.number().required("Field Proposal wajib dipilih"),
    upload_file: yup.string().required("Field Lampiran wajib diisi"),
    progress: yup.number().nullable().required("Field Persentase wajib diisi"),
    company_name: yup.string(),
    location: yup.string(),
    proposal_title: yup.string(),
    user_name: yup.string(),
});

const yupSync = createYupSync(schema);

const Create = (props: TPropsCreateProgramMonitoring) => {
    const { isLoading, setIsLoading } = useLoading();
    const [proposals, setProposals] = React.useState([]);
    const [form] = Form.useForm();
    const watchProposalId = Form.useWatch("proposal_id", form);

    const onSubmit = (data) => {
        setIsLoading(true);

        Inertia.post(EndpointRoute.CreateProgramMonitoring, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerFormError(form);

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
        if (watchProposalId) {
            Axios.post(EndpointRoute.AutoFieldDetailProposalProgramMonitoring, {
                proposal_id: watchProposalId,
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
    }, [watchProposalId]);

    return (
        <>
            <Main title="Pemantauan Program">
                <MainContent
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
                        onFinish={onSubmit}
                        style={{ width: "100%", marginTop: "20px" }}
                        layout="vertical"
                    >
                        <BoxContainer
                            title={
                                <Typography.Title
                                    level={5}
                                    style={{
                                        color: "white",
                                    }}
                                >
                                    Tambah Pemantauan Program TJSL
                                </Typography.Title>
                            }
                        >
                            <Container>
                                <Row gutter={30} justify="start">
                                    <Col md={{ span: 20 }}>
                                        <Form.Item
                                            rules={[yupSync("proposal_id")]}
                                            name="proposal_id"
                                            label="No Proposal"
                                        >
                                            <Select
                                                placeholder="Pilih"
                                                onSearch={handleSearchProposal}
                                                showSearch
                                                options={proposals}
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            rules={[yupSync("proposal_title")]}
                                            name="proposal_title"
                                            label="Judul Proposal"
                                        >
                                            <Input
                                                placeholder="Masukkan Judul Proposal"
                                                disabled
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            rules={[yupSync("company_name")]}
                                            name="company_name"
                                            label="Penerima Bantuan"
                                        >
                                            <Input
                                                placeholder="Masukkan Penerima Bantuan"
                                                disabled
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            rules={[yupSync("user_name")]}
                                            name="user_name"
                                            label="Pembuat Laporan"
                                        >
                                            <Input
                                                placeholder="Masukkan Pembuat Laporan"
                                                disabled
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            rules={[yupSync("location")]}
                                            name="location"
                                            label="Lokasi Bantuan"
                                        >
                                            <Input.TextArea
                                                placeholder="Masukkan Lokasi Bantuan"
                                                disabled
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            rules={[yupSync("progress")]}
                                            name="progress"
                                            label="Persentase Progres Program TJSL"
                                        >
                                            <InputNumber
                                                min={0}
                                                max={100}
                                                style={{ width: "100%" }}
                                                placeholder="Masukkan Persentase Progres Program TJSL *"
                                            />
                                        </Form.Item>
                                        <Form.Item
                                            rules={[yupSync("upload_file")]}
                                            label="Lampiran Laporan Pemantauan"
                                            name="upload_file"
                                        >
                                            <UploadTemplateInput
                                                placeholder="Tambah File"
                                                module="program-monitoring"
                                                prefix="programMonitoring"
                                                fileVersion={1}
                                                accept={pdfFileType}
                                                templateUrl={props.template}
                                            />
                                        </Form.Item>

                                        <Space
                                            direction="horizontal"
                                            style={{ marginTop: "12px" }}
                                        >
                                            <Button
                                                type="ghost"
                                                disabled={isLoading}
                                                onClick={handleCancel}
                                            >
                                                Kembali
                                            </Button>

                                            <Button
                                                loading={isLoading}
                                                type="primary"
                                                htmlType="submit"
                                            >
                                                Kirim
                                            </Button>
                                        </Space>
                                    </Col>
                                </Row>
                            </Container>
                        </BoxContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default Create;
