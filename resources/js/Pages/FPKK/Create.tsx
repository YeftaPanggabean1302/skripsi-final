import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Col,
    DatePicker,
    Form,
    Input,
    Row,
    Select,
    Space,
    notification,
} from "antd";
import React, { useMemo, useState } from "react";
import * as yup from "yup";

import FileInfo from "@/Components/Text/FileInfo";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { docFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataFPKKProposal, TFormFPKK } from "@/Modules/FPKK";
import { createYupSync } from "@/Utils/utils";
import { EProposalStatus } from "@/Modules/Proposals";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import moment from "moment";
import MainContent from "@/Components/Container/MainContent";
import { useFetch } from "@/Utils/hooks";
import Axios from "axios";
import ZenContainer from "@/Components/Container/ZenContainer";
import { debounce } from "@/Utils/debounce";

type TFPKKCreateProps = {
    proposals: TDataFPKKProposal[];
    fpkkAttachmentTemplate: string;
};

const schema: yup.SchemaOf<TFormFPKK> = yup.object().shape({
    fpkk_number: yup.string().required("Field Nomor wajib diisi"),
    allocated_budget: yup
        .string()
        .required("Field Allocated Budget wajib diisi"),
    implementation_start_date: yup
        .date()
        .required("Field Mulai Pelaksanaan Program wajib diisi"),
    implementation_end_date: yup
        .date()
        .required("Field Selesai Pelaksanaan Program wajib diisi")
        .test({
            message:
                "Field selesai pelaksanaan wajib setelah field Mulai Pelaksanaan Program",
            test: (endDate, ctx) => {
                const startDate = ctx.parent.implementation_start_date;
                const validEndDate =
                    moment(endDate).diff(moment(startDate)) > 0;
                return validEndDate;
            },
        }),
    activity_name: yup.string().required("Field Nama Kegiatan wajib diisi"),
    activity_description: yup
        .string()
        .required("Field Uraian Kegiatan wajib diisi"),
    status: yup.string().required("Field Status wajib diisi"),
    proposal_id: yup.number().required("Field Proposal ID wajib diisi"),
    attachment: yup.string().required("Field Lampiran FPKK wajib diisi"),
});

const yupSync = createYupSync(schema);

const CreatePage = (props: TFPKKCreateProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [proposalKeyword, setProposalKeyword] = useState();
    const [form] = Form.useForm();
    const proposals = useFetch(["proposals", proposalKeyword], () =>
        Axios.post(EndpointRoute.SelectOptionsFpkkProposals, {
            search: proposalKeyword,
        }),
    );

    const watchProposalId = Form.useWatch("proposal_id", form);
    const selectedProposal = useMemo(
        () =>
            proposals?.data?.data?.data?.find(
                (proposal) => proposal.id === watchProposalId,
            ),
        [watchProposalId],
    );

    const handleProposalOptions = debounce((keyword) => {
        setProposalKeyword(keyword);
    }, 300);

    const handleSubmit = (data) => {
        setIsLoading(true);

        data.allocated_budget = selectedProposal.budget;
        data.status = EProposalStatus.Process;
        data.implementation_end_date =
            data.implementation_end_date.format("YYYY-MM-DD");
        data.implementation_start_date =
            data.implementation_start_date.format("YYYY-MM-DD");

        Inertia.post(EndpointRoute.CreateFPKK, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const handleDraft = debounce(async (isAutosave = false) => {
        if (!isAutosave) {
            await form.validateFields();
            const data = form.getFieldsValue();
            setIsLoading(true);

            data.allocated_budget = selectedProposal.budget;
            data.status = EProposalStatus.Draft;
            data.implementation_end_date = data.implementation_end_date
                ? data.implementation_end_date.format("YYYY-MM-DD")
                : null;
            data.implementation_start_date = data.implementation_start_date
                ? data.implementation_start_date.format("YYYY-MM-DD")
                : null;

            Inertia.post(EndpointRoute.CreateFPKK, data, {
                onFinish: () => {
                    setIsLoading(false);
                },
            });
        } else {
            setIsLoading(true);
            const data = form.getFieldsValue();
            data.allocated_budget = selectedProposal?.budget ?? null;
            data.status = EProposalStatus.Draft;
            data.implementation_end_date = data.implementation_end_date
                ? data.implementation_end_date.format("YYYY-MM-DD")
                : null;
            data.implementation_start_date = data.implementation_start_date
                ? data.implementation_start_date.format("YYYY-MM-DD")
                : null;

            await Axios.post(EndpointRoute.CreateAutosaveFPKK, data)
                .then((res) => {
                    setIsLoading(false);
                    Inertia.replace(
                        `${Route.CreateFPKKAutosave}/${res.data.data.id}`,
                    );
                })
                .catch((err) => {
                    setIsLoading(false);
                    notification["error"]({
                        message: "Error",
                        description: err.message,
                    });
                });
        }
    }, 500);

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
            <Main title="Tambah Formulir Persetujuan Kegiatan Kesekretariatan">
                <MainContent
                    breadcrumbs={[
                        { label: "Daftar FPKK", href: Route.FPKK },
                        { label: "Tambah FPKK", href: Route.CreateFPKK },
                    ]}
                >
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={handleSubmit}
                        disabled={isLoading}
                        layout="vertical"
                    >
                        <ZenContainer title="Tambah FPKK">
                            <Form.Item
                                rules={[yupSync("fpkk_number")]}
                                label="Nomor"
                                name="fpkk_number"
                            >
                                <Input
                                    placeholder="Masukkan Nomor"
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>
                            <Form.Item
                                rules={[yupSync("proposal_id")]}
                                label="Nomor Proposal"
                                name="proposal_id"
                            >
                                <Select
                                    options={proposals?.data?.data?.data?.map(
                                        (proposal) => ({
                                            label: proposal.name,
                                            value: proposal.id,
                                        }),
                                    )}
                                    loading={proposals.isLoading}
                                    onSearch={handleProposalOptions}
                                    showSearch
                                    onSelect={() => handleDraft(true)}
                                    notFoundContent={null}
                                    defaultActiveFirstOption={false}
                                    filterOption={false}
                                    placeholder="Pilih"
                                />
                            </Form.Item>
                            {selectedProposal && (
                                <Row gutter={16}>
                                    <Col span={24} lg={24}>
                                        <FileInfo
                                            label="Lampiran Assessment"
                                            title={
                                                selectedProposal
                                                    .assessmentAttachment
                                                    ?.upload_file
                                            }
                                            link={
                                                selectedProposal
                                                    .assessmentAttachment
                                                    ?.upload_file_url
                                            }
                                        />
                                    </Col>

                                    <Col span={24} lg={24}>
                                        <FileInfo
                                            label="Lampiran Memo Penyaluran"
                                            title={
                                                selectedProposal.memoAttachment
                                                    ?.upload_file
                                            }
                                            link={
                                                selectedProposal.memoAttachment
                                                    ?.upload_file_url
                                            }
                                        />
                                    </Col>
                                </Row>
                            )}

                            <Form.Item
                                rules={[yupSync("activity_name")]}
                                name="activity_name"
                                label="Nama Kegiatan"
                            >
                                <Input
                                    placeholder="Masukkan Nama Kegiatan"
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("activity_description")]}
                                name="activity_description"
                                label="Uraian Kegiatan"
                            >
                                <Input.TextArea
                                    placeholder="Masukkan Uraian Kegiatan"
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Row gutter={16}>
                                <Col span={24} lg={12}>
                                    <Form.Item
                                        rules={[
                                            yupSync(
                                                "implementation_start_date",
                                            ),
                                        ]}
                                        name="implementation_start_date"
                                        label="Mulai Pelaksanaan Program"
                                    >
                                        <DatePicker
                                            style={{ width: "100%" }}
                                            placeholder="Mulai Pelaksanaan Program"
                                            onChange={() => handleDraft(true)}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={24} lg={12}>
                                    <Form.Item
                                        rules={[
                                            yupSync("implementation_end_date"),
                                        ]}
                                        name="implementation_end_date"
                                        label="Selesai Pelaksanaan Program"
                                        dependencies={[
                                            "implementation_start_date",
                                        ]}
                                    >
                                        <DatePicker
                                            style={{ width: "100%" }}
                                            placeholder="Selesai Pelaksanaan Program"
                                            onChange={() => handleDraft(true)}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item
                                rules={[yupSync("attachment")]}
                                label="Lampiran FPKK"
                                name="attachment"
                            >
                                <UploadTemplateInput
                                    accept={docFileType}
                                    placeholder="Tambah File"
                                    module="fpkk"
                                    prefix="attachment"
                                    templateUrl={props.fpkkAttachmentTemplate}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    <Button
                                        type="ghost"
                                        onClick={() => handleDraft(false)}
                                    >
                                        Draft
                                    </Button>
                                    <Button type="primary" htmlType="submit">
                                        Kirim
                                    </Button>
                                </Space>
                            </Row>
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default CreatePage;
