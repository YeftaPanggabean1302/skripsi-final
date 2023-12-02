/* eslint-disable @typescript-eslint/naming-convention */
import BorderedContainer from "@/Components/Container/BorderedContainer";
import GhostContainer from "@/Components/Container/GhostContainer";
import MainContent from "@/Components/Container/MainContent";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import DownloadIcon from "@/Components/Icon/DownloadIcon";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { docFileType, useLoading } from "@/Modules/Common";
import {
    SPMStatus,
    TDataFormSPM,
    TDataSPMProposal,
    TPropsCreateSPM,
    TSPMProposalBeneficiaryDocument,
} from "@/Modules/SPM";
import { setServerError, useServerError } from "@/Utils/error";
import { toCurrency } from "@/Utils/utils";
import { PlusOutlined } from "@ant-design/icons";
import { yupResolver } from "@hookform/resolvers/yup";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Col,
    Form,
    Row,
    Space,
    Table,
    TableColumnsType,
    Typography,
    notification,
} from "antd";
import Axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { debounce } from "../../Utils/debounce";

const schema: yup.SchemaOf<TDataFormSPM> = yup.object().shape({
    spm_number: yup.string().required("Field Nomor Wajib Diisi"),
    beneficiary_name: yup
        .string()
        .required("Field Penerima Bantuan Wajib Diisi"),
    payment_amount: yup.string().required("Field Jumlah Bantuan Wajib Diisi"),
    payment_type: yup.string().required("Field Metode Pembayaran Wajib Diisi"),
    status: yup.string(),
    proposal_id: yup.string().required("Field Proposal Wajib Diisi"),
    upload_file: yup.string().required("Field Lampiran Wajib Diisi"),
    attachment: yup.string(),
    beneficiary_document_ids: yup.array(),
});

const Create = (props: TPropsCreateSPM) => {
    const { isLoading: isAddLoading, setIsLoading: setIsAddLoading } =
        useLoading();
    const { isLoading: isDraftLoading, setIsLoading: setIsDraftLoading } =
        useLoading();
    const { proposals, paymentTypes } = props;
    const [idSPM, setIdSPM] = React.useState<number>(null);
    const [selectedProposal, setSelectedProposal] =
        React.useState<TDataSPMProposal>(null);

    const { handleSubmit, control, setValue, getValues } =
        useForm<TDataFormSPM>({
            mode: "onChange",
            resolver: yupResolver(schema),
        });

    const handleSave = handleSubmit(async (data) => {
        setIsAddLoading(true);
        data.attachment = data.upload_file;
        data.status = SPMStatus.Approval;
        Inertia.post(EndpointRoute.CreateSPM, data, {
            onFinish: () => {
                setIsAddLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleDraft = handleSubmit(async (data) => {
        setIsDraftLoading(true);
        data.attachment = data.upload_file;
        data.status = SPMStatus.Draft;
        Inertia.post(EndpointRoute.CreateSPM, data, {
            onFinish: () => {
                setIsDraftLoading(false);
            },
        });
    });

    const columns: TableColumnsType<TSPMProposalBeneficiaryDocument> =
        React.useMemo(
            () => [
                {
                    title: "Nama Dokumen Pendukung",
                    key: "document_name",
                    dataIndex: "document_name",
                    sorter: true,
                    render: (_, record) => (
                        <Typography.Text underline type="secondary">
                            {record.document_name || "-"}
                        </Typography.Text>
                    ),
                },
                {
                    title: "Lampiran Dokumen",
                    key: "attachment",
                    dataIndex: "attachment",
                    sorter: false,
                    render: (_, record) => (
                        <Typography.Link
                            target="_blank"
                            href={record.document_attachment?.upload_file_url}
                            underline
                            type="secondary"
                            italic
                            style={{
                                color: "var(--blue-primary-5)",
                            }}
                        >
                            {record.document_attachment?.upload_file || "-"}
                        </Typography.Link>
                    ),
                },
            ],
            [],
        );

    const proposalOptions = React.useMemo(() => {
        return (
            proposals?.map((proposal) => ({
                label: proposal.name,
                value: proposal.id,
            })) || []
        );
    }, []);

    const paymentTypeOptions = React.useMemo(() => {
        return (
            paymentTypes?.map((paymentType) => ({
                label: paymentType,
                value: paymentType,
            })) || []
        );
    }, []);

    const handleProposalChange = async (proposal_id: number) => {
        const { data } = await Axios.post<{ data: TDataSPMProposal }>(
            `${EndpointRoute.AutoFieldDetailProposalSPM}`,
            {
                proposal_id,
            },
        );

        setValue("proposal_id", proposal_id);
        setValue("beneficiary_name", data?.data.beneficiary?.company_name);
        setValue("payment_amount", data?.data.payment_amount);
        setSelectedProposal(data?.data);
        autoSaveDraft();
    };

    const handlePaymentTypeChange = async (payment_type: string) => {
        setValue("payment_type", payment_type);
        autoSaveDraft();
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleUploadFileChange = async (file: any) => {
        setValue("upload_file", file);
        autoSaveDraft();
    };

    const autoSaveDraft = debounce(async () => {
        setIsDraftLoading(true);
        const data = getValues();
        if (data.upload_file) {
            data.attachment = data.upload_file;
        }
        data.status = SPMStatus.Draft;
        await Axios.post(`${EndpointRoute.AutoSaveSPM}`, {
            ...data,
        })
            .then((res) => {
                setIsDraftLoading(false);
                setIdSPM(res.data.data.id);
                Inertia.replace(
                    `${Route.CreateSPMAutosave}/${res.data.data.id}`,
                );
            })
            .catch((err) => {
                setIsDraftLoading(false);
                notification["error"]({
                    message: "Error",
                    description: err.message,
                });
            });
    }, 500);

    return (
        <>
            <Main title="Tambah Surat Perintah Membayar">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar SPM", href: Route.SPM },
                        { label: "Tambah SPM", href: null },
                    ]}
                >
                    <Form
                        colon={false}
                        style={{ marginTop: "-16px" }}
                        layout="vertical"
                        disabled={isAddLoading || isDraftLoading}
                    >
                        <GhostContainer
                            title="Tambah Surat Perintah Membayar"
                            extra={
                                <Space direction="horizontal">
                                    <Button
                                        loading={isDraftLoading}
                                        type="dashed"
                                        onClick={handleDraft}
                                        size="large"
                                    >
                                        Draft
                                    </Button>
                                    <Button
                                        loading={isAddLoading}
                                        type="primary"
                                        onClick={handleSave}
                                        size="large"
                                    >
                                        Kirim
                                    </Button>
                                </Space>
                            }
                        >
                            <Space
                                direction="vertical"
                                size="large"
                                style={{ display: "flex", width: "100%" }}
                            >
                                <BorderedContainer
                                    type="inner"
                                    title="Detail Surat Perintah Membayar"
                                    headStyle={{ display: "none" }}
                                >
                                    <Row gutter={16}>
                                        <Col span={24} lg={12}>
                                            <ControlledTextInput
                                                control={control}
                                                name="spm_number"
                                                label="Nomor"
                                                placeholder="Nomor"
                                                onBlur={autoSaveDraft}
                                                required
                                            />
                                        </Col>
                                        <Col span={24} lg={12}>
                                            <ControlledSelectInput
                                                showSearch
                                                name="proposal_id"
                                                label="Nomor Proposal - Judul Proposal"
                                                placeholder="Pilih Nomor Proposal - Judul Proposal"
                                                optionFilterProp="children"
                                                control={control}
                                                options={proposalOptions}
                                                onChange={handleProposalChange}
                                                required
                                            />
                                        </Col>
                                    </Row>

                                    <Row gutter={16}>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{
                                                    marginTop: "15px",
                                                }}
                                            >
                                                <Col span={24} lg={12}>
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            color: "#919EAB",
                                                        }}
                                                    >
                                                        Penerima Bantuan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={24} lg={12}>
                                                    <Typography.Text>
                                                        {selectedProposal
                                                            ?.beneficiary
                                                            ?.company_name ||
                                                            "-"}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{
                                                    marginTop: "15px",
                                                }}
                                            >
                                                <Col span={24} lg={12}>
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            color: "#919EAB",
                                                        }}
                                                    >
                                                        FPKK
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={24} lg={12}>
                                                    <Typography.Link
                                                        italic
                                                        style={{
                                                            color: "var(--blue-primary-5)",
                                                        }}
                                                        target="_blank"
                                                        href={
                                                            selectedProposal
                                                                ?.fpkk_attachment
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ?.fpkk_attachment
                                                            ?.upload_file ||
                                                            "-"}
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>

                                    <Row gutter={16}>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{ marginTop: "15px" }}
                                            >
                                                <Col
                                                    span={24}
                                                    lg={{ span: 12 }}
                                                >
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            color: "#919EAB",
                                                        }}
                                                    >
                                                        Assessment
                                                    </Typography.Text>
                                                </Col>
                                                <Col
                                                    span={24}
                                                    lg={{ span: 12 }}
                                                >
                                                    <Typography.Link
                                                        italic
                                                        style={{
                                                            color: "var(--blue-primary-5)",
                                                        }}
                                                        target="_blank"
                                                        href={
                                                            selectedProposal
                                                                ?.assessment_attachment
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ?.assessment_attachment
                                                            ?.upload_file ||
                                                            "-"}
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{ marginTop: "15px" }}
                                            >
                                                <Col span={24} lg={12}>
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            color: "#919EAB",
                                                        }}
                                                    >
                                                        BAST
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={24} lg={12}>
                                                    <Typography.Link
                                                        italic
                                                        style={{
                                                            color: "var(--blue-primary-5)",
                                                        }}
                                                        target="_blank"
                                                        href={
                                                            selectedProposal
                                                                ?.bast_attachment
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ?.bast_attachment
                                                            ?.upload_file ||
                                                            "-"}
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>

                                    <Row gutter={16}>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{ marginTop: "15px" }}
                                            >
                                                <Col
                                                    span={24}
                                                    lg={{ span: 12 }}
                                                >
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            color: "#919EAB",
                                                        }}
                                                    >
                                                        Memo Penyaluran
                                                    </Typography.Text>
                                                </Col>
                                                <Col
                                                    span={24}
                                                    lg={{ span: 12 }}
                                                >
                                                    <Typography.Link
                                                        italic
                                                        style={{
                                                            color: "var(--blue-primary-5)",
                                                        }}
                                                        target="_blank"
                                                        href={
                                                            selectedProposal
                                                                ?.distribution_memo_attachment
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ?.distribution_memo_attachment
                                                            ?.upload_file ||
                                                            "-"}
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{ marginTop: "15px" }}
                                            >
                                                <Col span={24} lg={12}>
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            color: "#919EAB",
                                                        }}
                                                    >
                                                        Jumlah Bantuan
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={24} lg={12}>
                                                    <Typography.Text>
                                                        {selectedProposal?.payment_amount
                                                            ? toCurrency(
                                                                  selectedProposal.payment_amount,
                                                              )
                                                            : "-"}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>

                                    <Row gutter={16}>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{
                                                    marginTop: "15px",
                                                }}
                                            >
                                                <Col
                                                    span={24}
                                                    lg={{ span: 12 }}
                                                >
                                                    <Typography.Text
                                                        type="secondary"
                                                        style={{
                                                            color: "#919EAB",
                                                        }}
                                                    >
                                                        PKS
                                                    </Typography.Text>
                                                </Col>
                                                <Col
                                                    span={24}
                                                    lg={{ span: 12 }}
                                                >
                                                    <Typography.Link
                                                        italic
                                                        style={{
                                                            color: "var(--blue-primary-5)",
                                                        }}
                                                        target="_blank"
                                                        href={
                                                            selectedProposal
                                                                ?.pks_attachment
                                                                ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ?.pks_attachment
                                                            ?.upload_file ||
                                                            "-"}
                                                    </Typography.Link>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col span={0} lg={12}></Col>
                                    </Row>

                                    <Row gutter={16}>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{
                                                    marginTop: "15px",
                                                }}
                                            >
                                                <Col span={24}>
                                                    <Typography.Text
                                                        style={{
                                                            margin: "5px 1rem 5px 0",
                                                        }}
                                                    >
                                                        Lampiran SPM
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={24}>
                                                    <Row
                                                        gutter={30}
                                                        justify="start"
                                                        style={{
                                                            marginTop: "8px",
                                                        }}
                                                    >
                                                        <Col
                                                            span={24}
                                                            md={{
                                                                span: "auto",
                                                            }}
                                                        >
                                                            <ControlledFileInput
                                                                placeholder="Tambah File"
                                                                label=""
                                                                control={
                                                                    control
                                                                }
                                                                name="upload_file"
                                                                labelCol={{
                                                                    xs: 24,
                                                                }}
                                                                module="spm"
                                                                prefix="attachment"
                                                                fileVersion={1}
                                                                accept={
                                                                    docFileType
                                                                }
                                                                uploadProps={{
                                                                    className:
                                                                        "upload-file-responsive",
                                                                }}
                                                                onChange={
                                                                    handleUploadFileChange
                                                                }
                                                                required
                                                            />
                                                        </Col>

                                                        <Col
                                                            span={24}
                                                            md={{
                                                                span: "auto",
                                                            }}
                                                        >
                                                            <Button
                                                                target="_blank"
                                                                href={
                                                                    props.spmAttachmentTemplate
                                                                }
                                                                icon={
                                                                    <DownloadIcon
                                                                        style={{
                                                                            verticalAlign:
                                                                                "text-bottom",
                                                                            marginRight:
                                                                                "4px",
                                                                        }}
                                                                    />
                                                                }
                                                                style={{
                                                                    color: "#007AA9",
                                                                    borderColor:
                                                                        "#007AA9",
                                                                    width: "100%",
                                                                }}
                                                            >
                                                                Download
                                                                Template
                                                            </Button>
                                                        </Col>
                                                    </Row>
                                                </Col>
                                            </Row>
                                        </Col>
                                        <Col span={24} lg={12}>
                                            <Row
                                                justify="start"
                                                style={{ marginTop: "15px" }}
                                            >
                                                <Col span={24}>
                                                    <ControlledSelectInput
                                                        showSearch
                                                        name="payment_type"
                                                        label="Metode Pembayaran"
                                                        placeholder="Pilih metode pembayaran"
                                                        optionFilterProp="children"
                                                        control={control}
                                                        options={
                                                            paymentTypeOptions
                                                        }
                                                        onChange={
                                                            handlePaymentTypeChange
                                                        }
                                                        required
                                                    />
                                                </Col>
                                            </Row>
                                        </Col>
                                    </Row>
                                </BorderedContainer>
                                <BorderedContainer
                                    type="inner"
                                    title="Daftar Dokumen Pendukung"
                                    bodyStyle={{ padding: 0 }}
                                    extra={
                                        <Button
                                            type="primary"
                                            disabled={
                                                !selectedProposal?.beneficiary
                                                    ?.id && !idSPM
                                            }
                                        >
                                            <Link
                                                href={`${Route.SPM}/beneficiaries/${selectedProposal?.beneficiary?.id}/add-document?spm_id=${idSPM}`}
                                            >
                                                <PlusOutlined className="data-table-menu__add-button__icon" />
                                                Tambah Dokumen
                                            </Link>
                                        </Button>
                                    }
                                >
                                    <Table
                                        className="card-table"
                                        rowSelection={{
                                            type: "checkbox",
                                            onChange: (
                                                selectedRowKeys: React.Key[],
                                                selectedRows: TSPMProposalBeneficiaryDocument[],
                                            ) => {
                                                setValue(
                                                    "beneficiary_document_ids",
                                                    selectedRows.map(
                                                        (selectedRow) =>
                                                            selectedRow.document_id,
                                                    ),
                                                );
                                                autoSaveDraft();
                                            },
                                            getCheckboxProps: (
                                                record: TSPMProposalBeneficiaryDocument,
                                            ) => ({
                                                name: record.document_name,
                                            }),
                                        }}
                                        columns={columns}
                                        dataSource={
                                            selectedProposal?.listBeneficiaryDocuments
                                        }
                                        rowKey={(record) =>
                                            record.document_id.toString()
                                        }
                                        pagination={false}
                                    />
                                </BorderedContainer>
                            </Space>
                        </GhostContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default Create;
