import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import {
    TSubmissionLegalReviewForm,
    TSubmissionLegalReviewUpdateProps,
} from "@/Modules/LegalReview";
import { TDataProposal } from "@/Modules/Proposals";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { formatCurrency } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Col,
    Form,
    Row,
    Space,
    Table,
    TableColumnsType,
    Typography,
} from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const schema: yup.SchemaOf<TSubmissionLegalReviewForm> = yup.object().shape({});

const Edit = (props: TSubmissionLegalReviewUpdateProps) => {
    const { proposalLegalReview } = props;

    const { isLoading, setIsLoading } = useLoading();
    const [selectedRows, setSelectedRows] = React.useState({
        items: [],
    });

    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = React.useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const templateUrl = props.templateForm
        ? `/attachment/show/${props?.templateForm}`
        : null;

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const { handleSubmit, control, watch } =
        useForm<TSubmissionLegalReviewForm>({
            mode: "onChange",
            // resolver: yupResolver(schema),
        });

    const onSubmit = handleSubmit((data) => {
        Inertia.post(
            `${EndpointRoute.UpdateSubmissionLegalReview}/${props.id}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    const onSave = handleSubmit((data) => {
        Inertia.post(
            `${EndpointRoute.UpdateSubmissionLegalReview}/${props.id}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    });

    // TODO change data type
    const columns: TableColumnsType<any> = React.useMemo(
        () => [
            {
                title: "Judul Proposal",
                key: "title",
                dataIndex: "title",
            },
            {
                title: "Sektor",
                key: "sector",
                dataIndex: "sector",
            },
            {
                title: "Jumlah (Rp)",
                key: "total_budget",
                dataIndex: "total_budget",
                render: (_, record) => (
                    <Typography.Text>
                        {formatCurrency(parseInt(record.total_budget)) || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Penerima Bantuan",
                key: "beneficiary_name",
                dataIndex: "beneficiary_name",
            },
            {
                title: "Wilayah",
                key: "location_province",
                dataIndex: "location_province",
            },
        ],
        [],
    );

    return (
        <>
            <Main
                title="Pengajuan Legal Review"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    {
                        label: "Pengajuan Legal Review",
                        href: Route.SubmissionLegalReview,
                    },
                    { label: "Edit Pengajuan Legal Review", href: null },
                ]}
            >
                <Form colon={false} style={{ width: "100%" }} layout="vertical">
                    <Row align="middle" justify="space-between">
                        <HeaderTitle title="Edit Pengajuan Legal Review" />

                        <Space direction="horizontal">
                            <Button
                                loading={isLoading}
                                type="default"
                                onClick={onSave}
                                style={{ border: "1px solid #01048A" }}
                            >
                                Simpan
                            </Button>
                            <Button
                                type="primary"
                                onClick={onSubmit}
                                style={{ backgroundColor: "#01048A" }}
                            >
                                Kirim
                            </Button>
                        </Space>
                    </Row>
                    <BoxContainer
                        title={
                            <Typography.Title level={5}>
                                Detail Pengajuan Legal Review
                            </Typography.Title>
                        }
                    >
                        <Container>
                            <Row gutter={30}>
                                <Col span={24}>
                                    <ControlledTextInput
                                        control={control}
                                        name="submission_legal_review_number"
                                        label="Nomor Pengajuan Legal Review"
                                        placeholder="M-069/SMI/DMR/DSP/0921"
                                    />
                                </Col>
                                <Col span={24}>
                                    <ControlledTextAreaInput
                                        control={control}
                                        name="about"
                                        label="Perihal"
                                        placeholder=""
                                    />
                                </Col>
                            </Row>

                            <Row gutter={30}>
                                <Col span={12} style={{ display: "flex" }}>
                                    <Typography.Text
                                        style={{
                                            margin: "5px 1rem 5px 0",
                                        }}
                                    >
                                        Lampiran Pengajuan Legal Review
                                    </Typography.Text>
                                    <ControlledFileInput
                                        placeholder="Tambah File"
                                        label=""
                                        control={control}
                                        name="upload_file"
                                        labelCol={{ xs: 24 }}
                                        module="upload_file"
                                        prefix={watch("batch")}
                                        fileVersion={1}
                                        accept=".pdf"
                                    />
                                </Col>

                                <Col md={{ span: 12 }}>
                                    <Button
                                        target="_blank"
                                        href={
                                            props.download_submission_legal_review_template
                                        }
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
                                        Download Template Pengajuan Legal Review
                                    </Button>
                                </Col>
                            </Row>
                        </Container>
                    </BoxContainer>

                    <BoxContainer
                        title={
                            <Row justify="space-between" align="middle">
                                <Col>
                                    <Typography.Title
                                        level={5}
                                        style={{ marginBottom: 0 }}
                                    >
                                        Daftar Proposal (Status Draft PKS)
                                    </Typography.Title>
                                </Col>
                            </Row>
                        }
                    >
                        <Table
                            rowSelection={{
                                type: "checkbox",
                                onChange: (
                                    selectedRowKeys: React.Key[],
                                    selectedRows: TDataProposal[],
                                ) => {
                                    setSelectedRows({
                                        items: selectedRows,
                                    });
                                },
                                getCheckboxProps: (record: TDataProposal) => ({
                                    name: record.title,
                                }),
                            }}
                            columns={columns}
                            dataSource={proposalLegalReview?.items || []}
                            rowKey={(record) => record.id.toString()}
                            pagination={{
                                current: proposalLegalReview?.meta?.page,
                                pageSize: proposalLegalReview?.meta?.perPage,
                                total: proposalLegalReview?.meta?.total,
                                pageSizeOptions: [10, 20, 50],
                                showSizeChanger: true,
                                showTotal: (
                                    total: number,
                                    range: [number, number],
                                ) =>
                                    `${range[0]}-${range[1]} of ${total} items`,
                            }}
                        />
                    </BoxContainer>
                </Form>
            </Main>
        </>
    );
};

export default Edit;
