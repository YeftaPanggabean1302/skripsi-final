import Container from "@/Components/Form/Components/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { EBastStatus, TFormBast } from "@/Modules/BAST";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Input, Row, Select, Space, Typography } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const schema: yup.SchemaOf<TFormBast> = yup.object().shape({
    bast_number: yup.string().required("Field No wajib diisi"),
    company_name: yup.string().required("Field Penerima Bantuan wajib diisi"),
    secondary_party: yup.string().required("Field Pihak Kedua wajib diisi"),
    proposal_id: yup.number().required("Field Proposal ID wajib diisi"),
    attachment: yup.string().required("Field attachment wajib diisi"),
});

const Create = (props) => {
    console.log(props);
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        watch,
        setValue,
    } = useForm<TFormBast>({
        mode: "onChange",
        // resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        data.attachment = data.upload_file;
        data.status = EBastStatus.PROCESS;

        Inertia.post(EndpointRoute.CreateBAST, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleDraft = handleSubmit((data) => {
        form.validateFields();

        setIsLoading(true);
        data.attachment = data.upload_file;
        data.status = EBastStatus.PROCESS;

        Inertia.post(EndpointRoute.CreateBAST, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    const proposalOptions = React.useMemo(() => {
        return props?.proposals?.map((proposal) => ({
            label: proposal.name,
            value: proposal.id,
        }));
    }, []);

    React.useEffect(() => {
        const selectedProposal = props.proposals?.find(
            (proposal) => proposal.id === watch("proposal_id"),
        );
        form.setFieldsValue({
            company_name: selectedProposal?.beneficiary,
            secondary_party: selectedProposal?.secondary_party,
        });

        setValue("company_name", selectedProposal?.beneficiary);
        setValue("secondary_party", selectedProposal?.secondary_party);
    }, [watch("proposal_id")]);

    return (
        <>
            <Main
                title="Tambah BAST"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: Route.BAST },
                    { label: "Tambah BAST", href: null },
                ]}
            >
                <Container title="Tambah BAST">
                    <Form
                        form={form}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <Row justify="start">
                            <Col md={{ span: 24 }}>
                                <ControlledTextInput
                                    control={control}
                                    name="bast_number"
                                    label="No"
                                    placeholder="Nomor, Contoh: 12/SMI/TJSL/2022"
                                />
                            </Col>
                        </Row>

                        <ControlledSelectInput
                            showSearch
                            name="proposal_id"
                            label="Nomor / Judul Proposal"
                            placeholder="Nomor / Judul Proposal"
                            optionFilterProp="children"
                            control={control}
                            options={proposalOptions}
                        />

                        <Row justify="start">
                            <Col md={{ span: 24 }}>
                                <ControlledTextInput
                                    control={control}
                                    name="company_name"
                                    label="Penerima Bantuan"
                                    placeholder="Penerima Bantuan"
                                    disabled={!watch("proposal_id")}
                                />
                            </Col>
                        </Row>

                        <Row justify="start">
                            <Col md={{ span: 24 }}>
                                <ControlledTextInput
                                    control={control}
                                    name="secondary_party"
                                    label="Pihak Kedua"
                                    placeholder="Pihak Kedua"
                                    disabled={!watch("proposal_id")}
                                />
                            </Col>
                        </Row>

                        <ControlledFileInput
                            placeholder="Upload File"
                            label="Lampiran BAST"
                            control={control}
                            name="upload_file"
                            labelCol={{ xs: 24 }}
                            module="assessments"
                        />

                        <Row justify="start">
                            <Space>
                                <Button type="ghost" onClick={handleDraft}>
                                    Simpan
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
                    </Form>
                </Container>
            </Main>
        </>
    );
};

export default Create;
