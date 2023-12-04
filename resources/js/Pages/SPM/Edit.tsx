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
    TPropsEditSPM,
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
import NProgress from "nprogress";
import ActionBeneficiaryDocument from "@/Components/DataTable/ActionBeneficiaryDocument";

const schema: yup.SchemaOf<TDataFormSPM> = yup.object().shape({
    spm_number: yup.string().required("Field Nomor Wajib Diisi"),
    beneficiary_name: yup
        .string()
        .required("Field Penerima Bantuan Wajib Diisi"),
    payment_amount: yup.string().required("Field Jumlah Bantuan Wajib Diisi"),
    payment_type: yup.string().required("Field Metode Pembayaran Wajib Diisi"),
    proposal_id: yup.string().required("Field Proposal Wajib Diisi"),
    upload_file: yup.string().required("Field Lampiran Wajib Diisi"),
    attachment: yup.string(),
    beneficiary_document_ids: yup.array(),
    status: yup.string(),
});

const Edit = (props: TPropsEditSPM) => {
    const { isLoading: isAddLoading, setIsLoading: setIsAddLoading } =
        useLoading();
    const { isLoading: isDraftLoading, setIsLoading: setIsDraftLoading } =
        useLoading();
    const { proposals, paymentTypes, data, isRevision } = props;
    const id = data?.spm_data?.spm_id;

    const [selectedRows, setSelectedRows] = React.useState(
        props.data?.listBeneficiaryDocuments?.filter(
            (document) => document.is_selected,
        ),
    );

    const [selectedProposal, setSelectedProposal] =
        React.useState<TDataSPMProposal>(null);

    const { handleSubmit, control, setValue, getValues } =
        useForm<TDataFormSPM>({
            mode: "onChange",
            defaultValues: {
                spm_number: data?.spm_data?.spm_number,
                proposal_id: data?.proposal_id,
                payment_type: data?.spm_data?.payment_type,
                upload_file: data?.spm_attachment?.upload_file,
                payment_amount: data?.spm_data?.payment_amount,
                beneficiary_name: data?.spm_data?.beneficiary_name,
                beneficiary_document_ids: data?.listBeneficiaryDocuments
                    ?.filter((document) => document.is_selected)
                    ?.map((docs) => docs.document_id),
            },
            resolver: yupResolver(schema),
        });

    const handleSave = handleSubmit(async (dataForm) => {
        setIsAddLoading(true);
        dataForm.attachment = dataForm.upload_file;
        dataForm.status =
            data.status === SPMStatus.Done
                ? SPMStatus.Done
                : SPMStatus.Approval;

        Inertia.put(`${EndpointRoute.UpdateSPM}/${id}`, dataForm, {
            onFinish: () => {
                setIsAddLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleDraft = handleSubmit(async (dataForm) => {
        setIsDraftLoading(true);
        dataForm.attachment = dataForm.upload_file;
        dataForm.status = SPMStatus.Draft;
        Inertia.put(`${EndpointRoute.UpdateSPM}/${id}`, dataForm, {
            onFinish: () => {
                setIsDraftLoading(false);
            },
        });
    });

    const handleCancel = () => {
        Inertia.get(`${Route.SPM}/${id}`);
    };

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
                {
                    title: "Aksi",
                    dataIndex: "",
                    key: "x",
                    render: (value, record, i) => (
                        <ActionBeneficiaryDocument
                            record={record}
                            key={i}
                            beneficiaryId={data.beneficiary.beneficiary_id}
                            module="spm_id"
                            moduleId={data.spm_data.spm_id}
                            moduleRoute={Route.SPM}
                        />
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

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleUploadFileChange = async (file: any) => {
        setValue("upload_file", file);
        autoSaveDraft();
    };

    const handlePaymentTypeChange = async (payment_type: string) => {
        setValue("payment_type", payment_type);
        autoSaveDraft();
    };

    const autoSaveDraft = debounce(async () => {
        NProgress.start();
        const dataForm = getValues();
        if (dataForm.upload_file) {
            dataForm.attachment = dataForm.upload_file;
        }
        dataForm.status =
            data.status === SPMStatus.Done ? SPMStatus.Done : SPMStatus.Draft;
        await Axios.post(`${EndpointRoute.AutoSaveSPM}`, {
            id: id,
            ...dataForm,
        })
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
    }, 500);

    return (
        <>
            <Main title="Revisi">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Daftar SPM", href: Route.SPM },
                        { label: "Detail SPM", href: `${Route.SPM}/${id}` },
                        {
                            label: isRevision ? "Revisi SPM" : "Edit SPM",
                            href: null,
                        },
                    ]}
                >
                    <Form
                        colon={false}
                        style={{ marginTop: "-16px" }}
                        layout="vertical"
                        disabled={isAddLoading || isDraftLoading}
                    >
                        <GhostContainer
                            title={`${
                                isRevision ? "Revisi" : "Edit"
                            } Surat Perintah Membayar`}
                            extra={
                                <Space direction="horizontal">
                                    {data.status !== SPMStatus.Done && (
                                        <Button
                                            loading={isDraftLoading}
                                            type="dashed"
                                            onClick={
                                                isRevision
                                                    ? handleCancel
                                                    : handleDraft
                                            }
                                            size="large"
                                        >
                                            {isRevision ? "Batal" : "Draft"}
                                        </Button>
                                    )}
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
                                                disabled={
                                                    isRevision ||
                                                    data.status ===
                                                        SPMStatus.Done
                                                }
                                                onChange={handleProposalChange}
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
                                                            ? selectedProposal
                                                                  ?.beneficiary
                                                                  ?.company_name
                                                            : data?.spm_data
                                                                  ?.beneficiary_name ||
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
                                                                ? selectedProposal
                                                                      ?.fpkk_attachment
                                                                      ?.upload_file_url
                                                                : data
                                                                      ?.fpkk_attachment
                                                                      ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ? selectedProposal
                                                                  ?.fpkk_attachment
                                                                  ?.upload_file
                                                            : data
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
                                                                ? selectedProposal
                                                                      ?.assessment_attachment
                                                                      ?.upload_file_url
                                                                : data
                                                                      ?.assessment_attachment
                                                                      ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ? selectedProposal
                                                                  ?.assessment_attachment
                                                                  ?.upload_file
                                                            : data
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
                                                                ? selectedProposal
                                                                      ?.bast_attachment
                                                                      ?.upload_file_url
                                                                : data
                                                                      ?.bast_attachment
                                                                      ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ? selectedProposal
                                                                  ?.bast_attachment
                                                                  ?.upload_file
                                                            : data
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
                                                                ? selectedProposal
                                                                      ?.distribution_memo_attachment
                                                                      ?.upload_file_url
                                                                : data
                                                                      ?.distribution_memo_attachment
                                                                      ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ? selectedProposal
                                                                  ?.distribution_memo_attachment
                                                                  ?.upload_file
                                                            : data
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
                                                        {selectedProposal
                                                            ? toCurrency(
                                                                  selectedProposal?.payment_amount,
                                                              )
                                                            : toCurrency(
                                                                  data?.spm_data
                                                                      ?.payment_amount,
                                                              )}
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
                                                                ? selectedProposal
                                                                      ?.pks_attachment
                                                                      ?.upload_file_url
                                                                : data
                                                                      ?.pks_attachment
                                                                      ?.upload_file_url
                                                        }
                                                    >
                                                        {selectedProposal
                                                            ? selectedProposal
                                                                  ?.pks_attachment
                                                                  ?.upload_file
                                                            : data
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
                                                        {`${
                                                            data.status ===
                                                            SPMStatus.Done
                                                                ? "Final "
                                                                : ""
                                                        }Lampiran SPM`}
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
                                                                prefix={
                                                                    data.status ===
                                                                    SPMStatus.Done
                                                                        ? "final"
                                                                        : "attachment"
                                                                }
                                                                fileVersion={1}
                                                                accept={
                                                                    data.status ===
                                                                    SPMStatus.Done
                                                                        ? "pdf"
                                                                        : docFileType
                                                                }
                                                                {...(data
                                                                    ?.spm_attachment
                                                                    ?.upload_file && {
                                                                    defaultFileList:
                                                                        [
                                                                            {
                                                                                uid: data?.spm_data?.spm_id?.toString(),
                                                                                name: data
                                                                                    ?.spm_attachment
                                                                                    ?.upload_file,
                                                                                preview:
                                                                                    data
                                                                                        ?.spm_attachment
                                                                                        ?.upload_file_url,
                                                                                url: data
                                                                                    ?.spm_attachment
                                                                                    ?.upload_file_url,
                                                                            },
                                                                        ],
                                                                })}
                                                                uploadProps={{
                                                                    className:
                                                                        "upload-file-responsive",
                                                                }}
                                                                onChange={
                                                                    handleUploadFileChange
                                                                }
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
                                                (!selectedProposal?.beneficiary
                                                    ?.id &&
                                                    !id) ||
                                                (!data?.beneficiary
                                                    ?.beneficiary_id &&
                                                    !id)
                                            }
                                        >
                                            <Link
                                                href={`${
                                                    Route.SPM
                                                }/beneficiaries/${
                                                    selectedProposal
                                                        ?.beneficiary?.id ||
                                                    data?.beneficiary
                                                        ?.beneficiary_id
                                                }/add-document?spm_id=${id}`}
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
                                                setSelectedRows(selectedRows);
                                                setValue(
                                                    "beneficiary_document_ids",
                                                    selectedRows.map(
                                                        (selectedRow) =>
                                                            selectedRow.document_id,
                                                    ),
                                                );
                                            },
                                            getCheckboxProps: (
                                                record: TSPMProposalBeneficiaryDocument,
                                            ) => ({
                                                name: record.document_name,
                                            }),
                                            selectedRowKeys: selectedRows?.map(
                                                (row) =>
                                                    row.document_id.toString(),
                                            ),
                                        }}
                                        columns={columns}
                                        dataSource={
                                            data?.listBeneficiaryDocuments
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

export default Edit;
