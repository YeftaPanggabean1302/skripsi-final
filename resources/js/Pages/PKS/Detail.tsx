import BoxContainer from "@/Components/Container/BoxContainer";
import TextInfo from "@/Components/Text/TextInfo";
import { TDataSupportDocument } from "@/Modules/SupportDocument";
import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Card,
    Col,
    Modal,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React, { memo } from "react";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TBeneficiaryDocument, TDataBeneficiary } from "@/Modules/Beneficiary";
import { PKSDocumentStatus, TDataPKS, TPKSDocument } from "@/Modules/PKS";
import Container from "@/Components/Container/Container";
import DistributionMemoCard from "@/Components/Detail/DistributionMemo/DistributionMemoCard";
import DistributionMemoHeader from "@/Components/Detail/DistributionMemo/DistributionMemoHeader";
import DistributionMemoProposalList from "@/Components/Detail/DistributionMemo/DistributionMemoProposalList";
import DistributionMemoProposalRecap from "@/Components/Detail/DistributionMemo/DistributionMemoProposalRecap";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import PKSHeader from "@/Components/Detail/PKS/PKSHeader";
import PKSCard from "@/Components/Detail/PKS/PKSCard";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsPKS = {
    data: TDataPKS;
};

const DetailPage = (props: TPropsPKS): JSX.Element => {
    const { data } = props;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeletePKS}/${data.id}`);
    };

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                onDelete();
            },
        });
    };

    const getStatusFPKKDocumentColor = (status: string) => {
        switch (status) {
            case PKSDocumentStatus.Draft:
                return "red";
            case PKSDocumentStatus.Feedback:
                return "yellow";
            case PKSDocumentStatus.Verified:
                return "green";
            default:
                return undefined;
        }
    };

    const handleDeletePKSDocument = (documentId: number) => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(`/pks/${data?.id}/delete/${documentId}`);
            },
        });
    };

    const columns: TableColumnsType<TPKSDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "name",
                key: "name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.name}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#01058A",
                        }}
                    >
                        {record.attachment?.upload_file}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                dataIndex: "status",
                key: "status",
                render: (value, record) => (
                    <Tag color={getStatusFPKKDocumentColor(record.status)}>
                        {record.status}
                    </Tag>
                ),
            },
            {
                title: "Feedback Dokumen Pendukung",
                dataIndex: "feedback",
                key: "feedback",
            },
            {
                title: "Aksi",
                dataIndex: "action",
                key: "action",
                render: (value, record) => (
                    <img
                        src="/images/remove-icon.svg"
                        onClick={() => handleDeletePKSDocument(record?.id)}
                    />
                ),
            },
        ],
        [],
    );

    return (
        <Main
            title="Daftar Perjanjian Kerjasama (PKS)"
            breadcrumbs={[
                {
                    label: "Dashboard",
                    href: Route.Dashboard,
                },
                {
                    label: "Daftar PKS",
                    href: Route.PKS,
                },
                {
                    label: "Detail PKS",
                    href: `${Route.PKS}/${data?.id}`,
                },
            ]}
        >
            <Container>
                <Row gutter={[16, 24]} style={{ marginTop: "1rem" }}>
                    <Col span={18}>
                        <PKSHeader pks={data} />

                        <PKSCard pks={data} />

                        <BoxContainer
                            title={
                                <Row justify="space-between" align="middle">
                                    <Col>
                                        <Typography.Title
                                            level={5}
                                            style={{ marginBottom: 0 }}
                                        >
                                            Daftar Dokumen Pendukung
                                        </Typography.Title>
                                    </Col>
                                    <Col>
                                        <Button
                                            type="primary"
                                            className="btn-primary"
                                        >
                                            <Link
                                                href={`${Route.Beneficiary}/${data.id}/add_document`}
                                            >
                                                <PlusOutlined className="data-table-menu__add-button__icon" />
                                                Tambah Dokumen
                                            </Link>
                                        </Button>
                                    </Col>
                                </Row>
                            }
                            style={{ marginTop: "20px" }}
                            className="support-document-list"
                        >
                            <Table columns={columns} dataSource={[]} />
                        </BoxContainer>
                    </Col>
                    <Col span={6}>
                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Workflow / Log Feedback Memo"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <Row gutter={5}>
                                <Col span={7}>
                                    <Typography.Text
                                        style={{ color: "#01048A" }}
                                    >
                                        Anda
                                    </Typography.Text>
                                </Col>
                                <Col span={10}>
                                    <Typography.Text type="secondary">
                                        Menambahkan Proposal
                                    </Typography.Text>
                                </Col>
                                <Col span={7}>
                                    <Typography.Text type="secondary">
                                        13 April 2022
                                    </Typography.Text>
                                </Col>
                            </Row>
                        </Card>

                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Log History File Memo"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <Row gutter={5}>
                                <Col span={7}>
                                    <Typography.Text
                                        style={{ color: "#01048A" }}
                                    >
                                        Anda
                                    </Typography.Text>
                                </Col>
                                <Col span={10}>
                                    <Typography.Text type="secondary">
                                        Menambahkan Proposal
                                    </Typography.Text>
                                </Col>
                                <Col span={7}>
                                    <Typography.Text type="secondary">
                                        13 April 2022
                                    </Typography.Text>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </Main>
    );
};

export default DetailPage;
