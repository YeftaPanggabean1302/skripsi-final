import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    EBastStatus,
    TDataBAST,
    TFormBast,
    TProposalBast,
} from "@/Modules/BAST";
import { allFileType, docFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Form, Input, Row, Select, Space } from "antd";
import React from "react";
import * as yup from "yup";

const schema: yup.SchemaOf<TFormBast> = yup.object().shape({
    bast_number: yup.string().required("Field No wajib diisi"),
    company_name: yup.string().required("Field Penerima Bantuan wajib diisi"),
    secondary_party: yup.string().required("Field Pihak Kedua wajib diisi"),
    proposal_id: yup.number().required("Field Proposal ID wajib diisi"),
    upload_file: yup.string().required("Field attachment wajib diisi"),
    attachment: yup.string(),
    status: yup.string(),
});

const yupSync = createYupSync(schema);

type TEditBastProps = {
    data: {
        data: TDataBAST;
    };
    proposals: TProposalBast[];
    download_bast_template: string;
    id: string;
};

const Edit = (props: TEditBastProps) => {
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

    const handleDraft = async () => {
        await form.validateFields();

        setIsLoading(true);

        const data = form.getFieldsValue();
        data.attachment = data.upload_file;
        data.status = EBastStatus.Draft;

        Inertia.put(`${EndpointRoute.UpdateBAST}/${props.id}`, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const handleCancel = () => {
        return Inertia.get(`${Route.BAST}/${props?.id}`);
    };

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
                            attachment: bast.attachment.upload_file,
                            company_name: bast.company_name,
                            proposal_id: bast.proposal_id,
                            secondary_party: bast.secondary_party,
                            upload_file: bast.attachment.upload_file,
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
                                <Input placeholder="Nomor, Contoh: 12/SMI/TJSL/2022" />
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
                                label="Lampiran BAST"
                                rules={[yupSync("upload_file")]}
                            >
                                <UploadTemplateInput
                                    placeholder="Tambah File"
                                    module="bast"
                                    prefix="attachment"
                                    accept={allFileType}
                                    templateUrl={props.download_bast_template}
                                    {...(bast.attachment.upload_file && {
                                        defaultFileList: [
                                            {
                                                uid: bast?.id.toString(),
                                                name: bast?.attachment
                                                    ?.upload_file,
                                                fileName:
                                                    bast?.attachment
                                                        ?.upload_file,
                                                status: "done",
                                                url: bast?.attachment
                                                    ?.upload_file_url,
                                            },
                                        ],
                                    })}
                                />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    <Button
                                        type="ghost"
                                        loading={isLoading}
                                        onClick={
                                            isDraft ? handleDraft : handleCancel
                                        }
                                    >
                                        {isDraft ? "Draft" : "Batal"}
                                    </Button>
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

export default Edit;
