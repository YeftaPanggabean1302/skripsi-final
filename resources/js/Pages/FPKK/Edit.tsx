import { Inertia } from "@inertiajs/inertia";
import {
    Anchor,
    Button,
    Col,
    DatePicker,
    Form,
    Input,
    Row,
    Select,
    Space,
} from "antd";
import React, { useEffect, useMemo } from "react";
import * as yup from "yup";

import ContainerForm from "@/Components/Form/Components/Container";
import FileInfo from "@/Components/Text/FileInfo";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataFPKK, TFormFPKK } from "@/Modules/FPKK";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import { createYupSync } from "@/Utils/utils";
import { EProposalStatus } from "@/Modules/Proposals";
import { TDataUser } from "@/Modules/User";
import moment from "moment";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";

const schema: yup.SchemaOf<TFormFPKK> = yup.object().shape({
    fpkk_number: yup.string().required("Field Nomor wajib diisi"),
    allocated_budget: yup
        .string()
        .required("Field Allocated Budget wajib diisi"),
    implementation_start_date: yup
        .date()
        .required("Field Mulai Pelaksanaan wajib diisi"),
    implementation_end_date: yup
        .date()
        .required("Field Selesai Pelaksanaan wajib diisi"),
    activity_name: yup.string().required("Field Nama Kegiatan wajib diisi"),
    activity_description: yup
        .string()
        .required("Field Uraian Kegiatan wajib diisi"),
    status: yup.string().required("Field Status wajib diisi"),
    proposal_id: yup.number().required("Field Proposal ID wajib diisi"),
    upload_file: yup.string().required("Field Lampiran FPKK wajib diisi"),
});

const yupSync = createYupSync(schema);

interface IFPKKEditProps {
    proposals: any[];
    data: {
        data: TDataFPKK;
    };
    headcountData?: {
        test: "";
    };
    user: {
        info: TDataUser;
    };
    fpkkAttachmentTemplate: string;
}

const EditPage = (props: IFPKKEditProps) => {
    const { proposals, data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchProposalId = Form.useWatch("proposal_id", form);
    const selectedProposal = useMemo(
        () => proposals.find((proposal) => proposal.id === watchProposalId),
        [watchProposalId],
    );

    const handleSubmit = (payload) => {
        setIsLoading(true);

        payload.attachment = payload.upload_file;
        payload.allocated_budget = selectedProposal.budget;
        payload.status = EProposalStatus.Process;

        Inertia.put(`${EndpointRoute.UpdateFPKK}/${data.data.id}`, payload, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const handleDraft = async () => {
        await form.validateFields();
        const payload = form.getFieldsValue();
        setIsLoading(true);

        payload.attachment = payload.upload_file;
        payload.allocated_budget = selectedProposal.budget;
        payload.status = EProposalStatus.Draft;

        Inertia.put(`${EndpointRoute.UpdateFPKK}/${data.data.id}`, payload, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, (key, obj) =>
            form.setFields([
                {
                    name: key,
                    errors: [obj.message],
                },
            ]),
        );
    });

    return (
        <>
            <Main
                title="Update FPKK"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar FPKK", href: Route.FPKK },
                    { label: "Update FPKK", href: null },
                ]}
            >
                <ContainerForm title="Update FPKK">
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        initialValues={{
                            ...data.data,
                            upload_file: data.data.attachment,
                            implementation_end_date:
                                data.data.implementation_end_date &&
                                moment(
                                    data.data.implementation_end_date,
                                    "MMMM YYYY",
                                ),
                            implementation_start_date:
                                data.data.implementation_end_date &&
                                moment(
                                    data.data.implementation_start_date,
                                    "MMMM YYYY",
                                ),
                        }}
                        onFinish={handleSubmit}
                        disabled={isLoading}
                        layout="vertical"
                    >
                        <Form.Item
                            rules={[yupSync]}
                            label="Nomor"
                            name="fpkk_number"
                        >
                            <Input placeholder="Masukkan Nomor" />
                        </Form.Item>
                        <Form.Item
                            rules={[yupSync]}
                            label="Nomor Proposal"
                            name="proposal_id"
                        >
                            <Select
                                options={proposals.map((proposal) => ({
                                    value: proposal.id,
                                    label: proposal.name,
                                }))}
                                placeholder="Pilih"
                            />
                        </Form.Item>
                        {selectedProposal && (
                            <Row gutter={10}>
                                <Col span={12}>
                                    <FileInfo
                                        label="Lampiran Assessment"
                                        title={
                                            selectedProposal.assessmentAttachment
                                        }
                                    />
                                </Col>

                                <Col span={12}>
                                    <FileInfo
                                        label="Lampiran Memo Penyaluran"
                                        title={selectedProposal.memoAttachment}
                                    />
                                </Col>
                            </Row>
                        )}

                        <Form.Item
                            rules={[yupSync]}
                            name="activity_name"
                            label="Nama Kegiatan"
                        >
                            <Input placeholder="Masukkan Nama Kegiatan" />
                        </Form.Item>

                        <Form.Item
                            rules={[yupSync]}
                            name="activity_description"
                            label="Uraian Kegiatan"
                        >
                            <Input.TextArea placeholder="Masukkan Uraian Kegiatan" />
                        </Form.Item>

                        <Row gutter={10}>
                            <Col span={12}>
                                <Form.Item
                                    rules={[yupSync]}
                                    name="implementation_start_date"
                                    label="Mulai Pelaksanaan"
                                >
                                    <DatePicker
                                        style={{ width: "100%" }}
                                        picker="month"
                                        placeholder="Mulai Pelaksanaan"
                                    />
                                </Form.Item>
                            </Col>

                            <Col span={12}>
                                <Form.Item
                                    rules={[yupSync]}
                                    name="implementation_end_date"
                                    label="Selesai Pelaksanaan"
                                >
                                    <DatePicker
                                        style={{ width: "100%" }}
                                        picker="month"
                                        placeholder="Selesai Pelaksanaan"
                                    />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Form.Item
                            rules={[yupSync]}
                            label="Lampiran FPKK"
                            name="upload_file"
                        >
                            <UploadTemplateInput
                                placeholder="Tambah File"
                                accept=".docx,.doc"
                                module="upload_file"
                                prefix="fpkk"
                                defaultFileList={[
                                    {
                                        name: data.data.attachment,
                                        uid: data.data.attachment,
                                    },
                                ]}
                                // TODO: replace placeholder with actual file template
                                templateUrl={props.fpkkAttachmentTemplate}
                            />
                        </Form.Item>

                        <Row justify="start">
                            <Space>
                                <Button type="ghost" onClick={handleDraft}>
                                    Simpan
                                </Button>
                                <Button type="primary" htmlType="submit">
                                    Kirim
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </ContainerForm>
            </Main>
        </>
    );
};

export default EditPage;
