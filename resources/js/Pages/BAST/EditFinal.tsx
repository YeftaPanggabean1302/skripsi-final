import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    EBastStatus,
    TDataBAST,
    TFormBastFinal,
    TProposalBast,
} from "@/Modules/BAST";
import { allFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Form, Input, Row, Select, Space, notification } from "antd";
import Axios from "axios";
import React from "react";
import * as yup from "yup";
import NProgress from "nprogress";
import { debounce } from "@/Utils/debounce";

const schema: yup.SchemaOf<TFormBastFinal> = yup.object().shape({
    bast_number: yup.string().required("Field No wajib diisi"),
    company_name: yup.string().required("Field Penerima Bantuan wajib diisi"),
    secondary_party: yup.string().required("Field Pihak Kedua wajib diisi"),
    proposal_id: yup.number().required("Field Proposal ID wajib diisi"),
    upload_file: yup.string().required("Field attachment wajib diisi"),
    attachment: yup.string(),
    status: yup.string(),

    rab: yup.string(),
    accountBook: yup.string(),
    receipt: yup.string(),
    invoice: yup.string(),
});

const yupSync = createYupSync(schema);

type EditBastProps = {
    data: {
        data: TDataBAST;
    };
    proposals: TProposalBast[];
    download_bast_template: string;
    id: string;
};

const EditFinal = (props: EditBastProps) => {
    const {
        data: { data: bast },
    } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchProposalId = Form.useWatch("proposal_id", form);

    const onSubmit = (data) => {
        setIsLoading(true);
        data.attachment = data.upload_file;
        data.status = EBastStatus.Done;

        Inertia.put(`${EndpointRoute.UpdateBAST}/${props.id}`, data, {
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

    const handleDraft = debounce(async (isAutosave = false) => {
        if (!isAutosave) {
            setIsLoading(true);
            const data = form.getFieldsValue();
            data.id = props.id;
            data.attachment = data.upload_file;
            data.status = EBastStatus.Draft;

            Inertia.put(`${EndpointRoute.UpdateBAST}/${props.id}`, data, {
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
            });
        } else {
            NProgress.start();

            const data = form.getFieldsValue();
            data.id = props.id;
            data.attachment = data.upload_file;
            data.status = EBastStatus.Draft;

            await Axios.post(EndpointRoute.CreateAutosaveBAST, data)
                .then(() => {
                    NProgress.done();
                })
                .catch((err) => {
                    NProgress.done();
                    notification["error"]({
                        message: "Error",
                        description: err.message,
                    });
                });
        }
    }, 500);

    const proposalOptions = React.useMemo(() => {
        return props?.proposals?.map((proposal) => ({
            label: proposal.name,
            value: proposal.id,
        }));
    }, []);

    React.useEffect(() => {
        const selectedProposal = props.proposals?.find(
            (proposal) => proposal.id === watchProposalId,
        );
        form.setFieldsValue({
            company_name: selectedProposal?.beneficiary,
            secondary_party: selectedProposal?.secondary_party,
        });
    }, [watchProposalId]);

    const isDraft = bast.status === EBastStatus.Draft;

    return (
        <>
            <Main title={isDraft ? "Edit BAST" : "Revisi BAST"}>
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar BAST", href: Route.BAST },
                        {
                            label: "Detail BAST",
                            href: `${Route.BAST}/${props.id}`,
                        },
                        {
                            label: isDraft ? "Edit BAST" : "Revisi BAST",
                            href: null,
                        },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        initialValues={{
                            attachment: bast.attachment
                                ? bast.attachment.upload_file
                                : "",
                            company_name: bast.company_name,
                            proposal_id: bast.proposal_id,
                            secondary_party: bast.secondary_party,
                            upload_file: bast.attachment
                                ? bast.attachment.upload_file
                                : "",
                            status: bast.status,
                            bast_number: bast.bast_number,
                        }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <ZenContainer
                            title={isDraft ? "Edit BAST" : "Revisi BAST"}
                        >
                            <Form.Item
                                name="bast_number"
                                label="No"
                                rules={[yupSync("bast_number")]}
                            >
                                <Input
                                    placeholder="Nomor, Contoh: 12/SMI/TJSL/2022"
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>
                            <Form.Item
                                name="proposal_id"
                                label="Nomor / Judul Proposal"
                                rules={[yupSync("proposal_id")]}
                            >
                                <Select
                                    options={proposalOptions}
                                    optionFilterProp="children"
                                    placeholder="Nomor / Judul Proposal"
                                    disabled={bast.status !== EBastStatus.Draft}
                                    onSelect={() => handleDraft(true)}
                                />
                            </Form.Item>
                            <Form.Item
                                name="company_name"
                                label="Penerima Bantuan"
                                rules={[yupSync("company_name")]}
                                shouldUpdate
                            >
                                <Input
                                    placeholder="Penerima Bantuan"
                                    disabled
                                />
                            </Form.Item>
                            <Form.Item
                                name="secondary_party"
                                label="Pihak Kedua"
                                rules={[yupSync("secondary_party")]}
                                shouldUpdate
                            >
                                <Input placeholder="Pihak Kedua" disabled />
                            </Form.Item>

                            <Form.Item
                                name="upload_file"
                                label="Final Lampiran BAST"
                                rules={[yupSync("upload_file")]}
                            >
                                <UploadTemplateInput
                                    placeholder="Upload File"
                                    module="bast"
                                    prefix="final"
                                    accept={allFileType}
                                    templateUrl={props.download_bast_template}
                                    {...(bast?.attachment && {
                                        defaultFileList: [
                                            {
                                                uid: bast?.id.toString(),
                                                name: bast?.attachment
                                                    ?.upload_file,
                                                preview:
                                                    bast?.attachment
                                                        ?.upload_file_url,
                                                url: bast?.attachment
                                                    ?.upload_file_url,
                                            },
                                        ],
                                    })}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                name="rab"
                                label="RAB"
                                rules={[yupSync("rab")]}
                            >
                                <UploadFileInput
                                    module="basts"
                                    prefix="rab"
                                    placeholder="Upload File"
                                    fileVersion={1}
                                    noStyle
                                    {...(bast?.additional_files
                                        .attachment_rab && {
                                        defaultFileList: [
                                            {
                                                uid: bast?.id.toString(),
                                                name: bast?.additional_files
                                                    .attachment_rab.upload_file,
                                                preview:
                                                    bast?.additional_files
                                                        .attachment_rab
                                                        .upload_file_url,
                                                url: bast?.additional_files
                                                    .attachment_rab
                                                    .upload_file_url,
                                            },
                                        ],
                                    })}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                name="accountBook"
                                label="Buku Rekening"
                                rules={[yupSync("accountBook")]}
                            >
                                <UploadFileInput
                                    module="basts"
                                    prefix="accountBook"
                                    placeholder="Upload File"
                                    fileVersion={1}
                                    noStyle
                                    {...(bast?.additional_files
                                        .attachment_account && {
                                        defaultFileList: [
                                            {
                                                uid: bast?.id.toString(),
                                                name: bast?.additional_files
                                                    .attachment_account
                                                    .upload_file,
                                                preview:
                                                    bast?.additional_files
                                                        .attachment_account
                                                        .upload_file_url,
                                                url: bast?.additional_files
                                                    .attachment_account
                                                    .upload_file_url,
                                            },
                                        ],
                                    })}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                name="receipt"
                                label="Kuitansi"
                                rules={[yupSync("receipt")]}
                            >
                                <UploadFileInput
                                    module="basts"
                                    prefix="receipt"
                                    placeholder="Upload File"
                                    fileVersion={1}
                                    noStyle
                                    {...(bast?.additional_files
                                        .attachment_receipt && {
                                        defaultFileList: [
                                            {
                                                uid: bast?.id.toString(),
                                                name: bast?.additional_files
                                                    .attachment_receipt
                                                    .upload_file,
                                                preview:
                                                    bast?.additional_files
                                                        .attachment_receipt
                                                        .upload_file_url,
                                                url: bast?.additional_files
                                                    .attachment_receipt
                                                    .upload_file_url,
                                            },
                                        ],
                                    })}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Form.Item
                                name="invoice"
                                label="Invoice"
                                rules={[yupSync("invoice")]}
                            >
                                <UploadFileInput
                                    module="basts"
                                    prefix="invoice"
                                    placeholder="Upload File"
                                    fileVersion={1}
                                    noStyle
                                    {...(bast?.additional_files
                                        .attachment_invoice && {
                                        defaultFileList: [
                                            {
                                                uid: bast?.id.toString(),
                                                name: bast?.additional_files
                                                    .attachment_invoice
                                                    .upload_file,
                                                preview:
                                                    bast?.additional_files
                                                        .attachment_invoice
                                                        .upload_file_url,
                                                url: bast?.additional_files
                                                    .attachment_invoice
                                                    .upload_file_url,
                                            },
                                        ],
                                    })}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    {bast.status === EBastStatus.Draft && (
                                        <Button
                                            type="ghost"
                                            loading={isLoading}
                                            onClick={() => handleDraft(false)}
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
                                </Space>
                            </Row>
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default EditFinal;
