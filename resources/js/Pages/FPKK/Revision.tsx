import { Inertia } from "@inertiajs/inertia";
import { Button, Col, DatePicker, Form, Input, Row, Select, Space } from "antd";
import React from "react";
import * as yup from "yup";
import FileInfo from "@/Components/Text/FileInfo";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { allFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { TDataFPKK, TFormFPKK } from "@/Modules/FPKK";
import { createYupSync } from "@/Utils/utils";
import { EProposalStatus } from "@/Modules/Proposals";
import { TDataUser } from "@/Modules/User";
import moment from "moment";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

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
        .required("Field Selesai Pelaksanaan wajib diisi")
        .test({
            message:
                "Field selesai pelaksanaan wajib setelah field mulai pelaksanaan",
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

interface IPropsEditFPKK {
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

const RevisionPage = (props: IPropsEditFPKK) => {
    const { data } = props;

    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const handleSubmit = (payload) => {
        setIsLoading(true);

        payload.allocated_budget = data.data.allocated_budget;
        payload.status = EProposalStatus.Process;
        payload.implementation_end_date =
            payload.implementation_end_date.format("YYYY-MM-DD");
        payload.implementation_start_date =
            payload.implementation_start_date.format("YYYY-MM-DD");

        Inertia.put(`${EndpointRoute.UpdateFPKK}/${data.data.id}`, payload, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const handleCancel = async () => {
        Inertia.visit(`${Route.FPKK}/${data?.data.id}`);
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
            <Main title="Revisi Formulir Persetujuan Kegiatan Kesekretariatan">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar FPKK", href: Route.FPKK },
                        {
                            label: "Detail FPKK",
                            href: `${Route.FPKK}/${data.data.id}`,
                        },
                        { label: "Revisi FPKK", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        initialValues={{
                            ...data.data,
                            attachment: data.data.attachment.upload_file,
                            implementation_end_date:
                                data.data.implementation_end_date &&
                                moment(
                                    new Date(data.data.implementation_end_date),
                                    "YYYY-MM-DD",
                                ),
                            implementation_start_date:
                                data.data.implementation_end_date &&
                                moment(
                                    new Date(
                                        data.data.implementation_start_date,
                                    ),
                                    "YYYY-MM-DD",
                                ),
                        }}
                        onFinish={handleSubmit}
                        disabled={isLoading}
                        layout="vertical"
                    >
                        <ZenContainer title="Revisi FPKK">
                            <Form.Item
                                rules={[yupSync("fpkk_number")]}
                                label="Nomor"
                                name="fpkk_number"
                            >
                                <Input placeholder="Masukkan Nomor" />
                            </Form.Item>
                            <Form.Item
                                rules={[yupSync("proposal_id")]}
                                label="Nomor Proposal"
                                name="proposal_id"
                            >
                                <Select
                                    options={[
                                        {
                                            label: data.data.proposal_name,
                                            value: data.data.proposal_id,
                                        },
                                    ]}
                                    placeholder="Pilih"
                                    disabled
                                />
                            </Form.Item>
                            <Row gutter={10}>
                                <Col span={12}>
                                    <FileInfo
                                        label="Lampiran Assessment"
                                        title={
                                            data.data.assessment_attachment
                                                ?.upload_file
                                        }
                                        link={
                                            data.data.assessment_attachment
                                                ?.upload_file_url
                                        }
                                    />
                                </Col>

                                <Col span={12}>
                                    <FileInfo
                                        label="Lampiran Memo Penyaluran"
                                        title={
                                            data.data.memo_attachment
                                                ?.upload_file
                                        }
                                        link={
                                            data.data.memo_attachment
                                                ?.upload_file_url
                                        }
                                    />
                                </Col>
                            </Row>

                            <Form.Item
                                rules={[yupSync("activity_name")]}
                                name="activity_name"
                                label="Nama Kegiatan"
                            >
                                <Input placeholder="Masukkan Nama Kegiatan" />
                            </Form.Item>

                            <Form.Item
                                rules={[yupSync("activity_description")]}
                                name="activity_description"
                                label="Uraian Kegiatan"
                            >
                                <Input.TextArea placeholder="Masukkan Uraian Kegiatan" />
                            </Form.Item>

                            <Row gutter={10}>
                                <Col span={12}>
                                    <Form.Item
                                        rules={[
                                            yupSync(
                                                "implementation_start_date",
                                            ),
                                        ]}
                                        name="implementation_start_date"
                                        label="Mulai Pelaksanaan"
                                    >
                                        <DatePicker
                                            style={{ width: "100%" }}
                                            placeholder="Mulai Pelaksanaan"
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        rules={[
                                            yupSync("implementation_end_date"),
                                        ]}
                                        name="implementation_end_date"
                                        label="Selesai Pelaksanaan"
                                        dependencies={[
                                            "implementation_start_date",
                                        ]}
                                    >
                                        <DatePicker
                                            style={{ width: "100%" }}
                                            placeholder="Selesai Pelaksanaan"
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
                                    placeholder="Tambah File"
                                    module="fpkk"
                                    prefix="attachment"
                                    accept={allFileType}
                                    defaultFileList={[
                                        {
                                            name: data.data.attachment
                                                .upload_file,
                                            url: data.data.attachment
                                                .upload_file_url,
                                            uid: data.data.attachment
                                                .upload_file,
                                        },
                                    ]}
                                    templateUrl={props.fpkkAttachmentTemplate}
                                />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    <Button type="ghost" onClick={handleCancel}>
                                        Batal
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

export default RevisionPage;
