import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { docFileType, useLoading } from "@/Modules/Common";
import {
    TFormProgramMonitoring,
    TPropsEditProgramMonitoring,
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
    upload_file: yup.string().nullable(),
    progress: yup.number().nullable().required("Field Persentase wajib diisi"),
    company_name: yup.string(),
    location: yup.string(),
    proposal_title: yup.string(),
    user_name: yup.string(),
});

const yupSync = createYupSync(schema);

const Edit = (props: TPropsEditProgramMonitoring) => {
    const { isLoading, setIsLoading } = useLoading();
    const { data, user, download_template_program_monioring } = props;
    const [proposals, setProposals] = React.useState([
        {
            label: `${props.data.proposal_number} - ${props.data.proposal_title}`,
            value: props.data.proposal_id,
        },
    ]);
    const [form] = Form.useForm();

    const watchProposalId = Form.useWatch("proposal_id", form);

    const onSubmit = (programMonitoring) => {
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
    };

    // Handle Server Validation Errors
    useServerFormError(form);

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
            upload_file: null,
            user_name: user?.info?.name,
        });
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
                        onFinish={onSubmit}
                        initialValues={{
                            company_name: data?.beneficiary_company_name,
                            location: `Desa ${data?.locations?.village} Kecamatan ${data?.locations?.district}, ${data?.locations?.city}, Provinsi ${data?.locations?.province}`,
                            progress: data?.progress,
                            proposal_id: data?.proposal_id,
                            proposal_title: data?.proposal_title,
                            upload_file: null,
                            user_name: user?.info?.name,
                        }}
                        form={form}
                    >
                        <BoxContainer
                            title={
                                <Typography.Title
                                    level={5}
                                    style={{
                                        color: "white",
                                    }}
                                >
                                    Edit Pemantauan Program TJSL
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
                                                accept={docFileType}
                                                templateUrl={
                                                    download_template_program_monioring
                                                }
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

export default Edit;
