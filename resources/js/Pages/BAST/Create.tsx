import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { EBastStatus, TFormBast } from "@/Modules/BAST";
import { docFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { createYupSync } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Button, Form, Input, Row, Select, Space, notification } from "antd";
import Axios from "axios";
import NProgress from "nprogress";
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

const Create = (props) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchProposalId = Form.useWatch("proposal_id", form);

    const onSubmit = (data) => {
        setIsLoading(true);
        data.attachment = data.upload_file;
        data.status = EBastStatus.Process;

        Inertia.post(EndpointRoute.CreateBAST, data, {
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

    const handleDraft = async (isAutosave = false) => {
        if (!isAutosave) {
            await form.validateFields();

            setIsLoading(true);
            const data = form.getFieldsValue();
            data.attachment = data.upload_file;
            data.status = EBastStatus.Draft;

            Inertia.post(EndpointRoute.CreateBAST, data, {
                onFinish: () => {
                    setIsLoading(false);
                },
            });
        } else {
            NProgress.start();
            setIsLoading(true);

            const data = form.getFieldsValue();
            data.attachment = data.upload_file;
            data.status = EBastStatus.Draft;

            await Axios.post(EndpointRoute.CreateBAST, data)
                .then((res) => {
                    setIsLoading(false);
                    NProgress.done();
                    Inertia.replace(
                        `${Route.CreateBASTAutosave}/${res.data.data.id}`,
                    );
                })
                .catch((err) => {
                    setIsLoading(false);
                    NProgress.done();
                    console.log(err);
                    notification["error"]({
                        message: "Error",
                        description: err.message,
                    });
                });
        }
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

    return (
        <>
            <Main title="Tambah BAST">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar BAST", href: Route.BAST },
                        { label: "Tambah BAST", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <ZenContainer title="Tambah BAST">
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
                                label="Lampiran BAST"
                                rules={[yupSync("upload_file")]}
                            >
                                <UploadTemplateInput
                                    placeholder="Tambah File"
                                    module="bast"
                                    prefix="attachment"
                                    accept={docFileType}
                                    templateUrl={props.download_bast_template}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    <Button
                                        type="ghost"
                                        loading={isLoading}
                                        onClick={() => handleDraft(false)}
                                    >
                                        Draft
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

export default Create;
