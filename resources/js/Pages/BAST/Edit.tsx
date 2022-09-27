import Container from "@/Components/Form/Components/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    EBastStatus,
    TDataBAST,
    TFormBast,
    TProposalBast,
} from "@/Modules/BAST";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import { Button, Col, Form, Row, Space, Typography } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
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

type EditBastProps = {
    data: {
        data: TDataBAST;
    };
    proposals: TProposalBast[];
    download_bast_template: string;
    id: string;
};

const Edit = (props: EditBastProps) => {
    const {
        data: { data: bast },
    } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const {
        handleSubmit,
        control,
        formState: { isValid },
        watch,
        setValue,
    } = useForm<TFormBast>({
        mode: "onChange",
        defaultValues: {
            attachment: bast.attachment,
            company_name: bast.company_name,
            proposal_id: bast.proposal_id,
            secondary_party: bast.secondary_party,
            upload_file: bast.attachment,
            status: bast.status,
            bast_number: bast.bast_number,
        },
        resolver: yupResolver(schema),
    });

    const onSubmit = handleSubmit((data) => {
        setIsLoading(true);
        data.attachment = data.upload_file;
        data.status = EBastStatus.Process;

        Inertia.put(`${EndpointRoute.UpdateBAST}/${props.id}`, data, {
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
        data.status = EBastStatus.Draft;

        Inertia.put(`${EndpointRoute.UpdateBAST}/${props.id}`, data, {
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
                title="Edit BAST"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: Route.BAST },
                    { label: "Edit BAST", href: null },
                ]}
            >
                <Container title="Edit BAST">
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

                        <Row justify="space-between" gutter={30}>
                            <Col md={{ span: 12 }} style={{ display: "flex" }}>
                                <Typography.Text
                                    style={{
                                        margin: "5px 1rem 5px 0",
                                    }}
                                >
                                    Lampiran BAST
                                </Typography.Text>
                                <ControlledFileInput
                                    placeholder="Upload File"
                                    label=""
                                    control={control}
                                    name="upload_file"
                                    module="upload_file"
                                    defaultFileList={[
                                        {
                                            uid: bast?.id.toString(),
                                            name: bast?.attachment,
                                            fileName: bast?.attachment,
                                            status: "done",
                                            url: `/attachment/show/${bast?.attachment}`,
                                        },
                                    ]}
                                />
                            </Col>

                            <Col md={{ span: 12 }}>
                                <Button
                                    target="_blank"
                                    href={props.download_bast_template}
                                    icon={
                                        <img
                                            src="/images/download.svg"
                                            style={{ marginRight: "10px" }}
                                        />
                                    }
                                    style={{
                                        color: "#01048A",
                                        borderColor: "#01048A",
                                    }}
                                >
                                    Download Template BAST
                                </Button>
                            </Col>
                        </Row>

                        <Row justify="start">
                            <Space>
                                <Button
                                    type="ghost"
                                    onClick={handleDraft}
                                    disabled={!isValid}
                                >
                                    Simpan
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={isLoading}
                                    disabled={!isValid}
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

export default Edit;
