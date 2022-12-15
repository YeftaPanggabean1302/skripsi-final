import BoxContainer from "@/Components/Container/BoxContainer";
import MainContent from "@/Components/Container/MainContent";
import TextInfo from "@/Components/Text/TextInfo";
import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Col,
    Modal,
    Row,
    Space,
    Table,
    TableColumnsType,
    Typography,
} from "antd";
import React from "react";
import HeaderTitle from "../../../Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import {
    TBeneficiaryDocument,
    TDataBeneficiary,
} from "../../../Modules/Beneficiary";

type TPropsBeneficiary = {
    data: TDataBeneficiary;
    beneficiaryDocuments: {
        data: TBeneficiaryDocument[];
    };
};

const DetailPage = (props: TPropsBeneficiary): JSX.Element => {
    const { data, beneficiaryDocuments } = props;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeleteBeneficiary}/${data.id}`);
    };

    const handleDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?, data yang dihapus dapat mempengaruhi pada data lainnya, pastikan data ini tidak digunakan.",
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

    const handleDeleteBeneficiaryDocument = (documentId: number) => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?, data yang dihapus dapat mempengaruhi pada data lainnya, pastikan data ini tidak digunakan.",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(
                    `/beneficiaries/${data?.id}/delete/${documentId}`,
                );
            },
        });
    };

    const columns: TableColumnsType<TBeneficiaryDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "name",
                key: "name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.support_document?.name}
                    </Typography.Text>
                ),
            },
            {
                title: "Modul",
                dataIndex: "module",
                key: "module",
                render: (value, record) => (
                    <Typography.Text>
                        {record.support_document?.module}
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
                title: "Versi",
                dataIndex: "version",
                key: "version",
                render: (value, record) => (
                    <Typography.Text type="secondary">
                        V{record.revision}
                    </Typography.Text>
                ),
            },
            {
                title: "Aksi",
                dataIndex: "action",
                key: "action",
                render: (value, record) => (
                    <img
                        src="/images/remove-icon.svg"
                        onClick={() =>
                            handleDeleteBeneficiaryDocument(record?.id)
                        }
                    />
                ),
            },
        ],
        [],
    );

    const dataSource = beneficiaryDocuments?.data;

    return (
        <Main title="Detail Penerima Bantuan">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    {
                        label: "Daftar Penerima Bantuan",
                        href: `${Route.Beneficiary}`,
                    },
                    {
                        label: "Detail Penerima Bantuan",
                        href: `${Route.Beneficiary}/${data?.id}`,
                    },
                ]}
            >
                <Row
                    justify="space-between"
                    style={{
                        width: "100%",
                    }}
                >
                    <HeaderTitle title={data?.company_name} />

                    <Space direction="horizontal" size={10}>
                        <Button type="ghost">
                            <Link
                                href={`${Route.UpdateBeneficiary}/${data?.id}`}
                            >
                                Edit
                            </Link>
                        </Button>
                        <Button danger onClick={handleDelete} type="primary">
                            Hapus
                        </Button>
                    </Space>
                </Row>

                <BoxContainer>
                    <Row>
                        <Col md={{ span: 12 }}>
                            <Space
                                direction="vertical"
                                size={20}
                                style={{ width: "100%" }}
                            >
                                <TextInfo
                                    title="No"
                                    value={data?.beneficiary_number}
                                />
                                <TextInfo
                                    title="Alamat"
                                    value={data?.address}
                                />
                                <TextInfo
                                    title="Nama PIC 1"
                                    value={data?.pic_name1}
                                />
                                <TextInfo
                                    title="Jabatan PIC 1"
                                    value={data?.position1}
                                />
                                <TextInfo
                                    title="Nama PIC 2"
                                    value={data?.pic_name2}
                                />
                                <TextInfo
                                    title="Jabatan PIC 2"
                                    value={data?.position2}
                                />
                            </Space>
                        </Col>

                        <Col md={{ span: 12 }}>
                            <Space
                                direction="vertical"
                                size={20}
                                style={{ width: "100%" }}
                            >
                                <TextInfo
                                    title="Nama Akun Yayasan"
                                    value={data?.bank_ref_name}
                                />
                                <TextInfo
                                    title="Nama Bank"
                                    value={data?.bank_name}
                                />
                                <TextInfo
                                    title="No Rekening"
                                    value={data?.bank_account_number}
                                />
                                <TextInfo
                                    title="Kantor Cabang"
                                    value={data?.bank_branch_office}
                                />
                            </Space>
                        </Col>
                    </Row>
                </BoxContainer>

                <BoxContainer
                    title={
                        <Row justify="space-between" align="middle">
                            <Col>
                                <Typography.Title
                                    level={5}
                                    style={{ marginBottom: 0, color: "white" }}
                                >
                                    Daftar Dokumen Pendukung
                                </Typography.Title>
                            </Col>
                            <Col>
                                <Button type="primary" className="btn-primary">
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
                    <Table
                        columns={columns}
                        dataSource={dataSource}
                        rowKey="id"
                    />
                </BoxContainer>
            </MainContent>
        </Main>
    );
};

export default DetailPage;
