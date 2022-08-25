import BoxContainer from "@/Components/Container/BoxContainer";
import TextInfo from "@/Components/Text/TextInfo";
import { TDataSupportDocument } from "@/Modules/SupportDocument";
import { ExclamationCircleFilled } from "@ant-design/icons";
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
import { TDataBeneficiary } from "../../../Modules/Beneficiary";

type TPropsBeneficiary = {
    data: TDataBeneficiary;
};

const DetailPage = (props: TPropsBeneficiary): JSX.Element => {
    const { data } = props;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeleteBeneficiary}/${data.id}`);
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

    const columns: TableColumnsType<TDataSupportDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "name",
                key: "name",
                render: (value, record) => (
                    <Typography.Text>{record.name}</Typography.Text>
                ),
            },
            {
                title: "Modul",
                dataIndex: "module",
                key: "module",
            },
            {
                title: "Lampiran Dokumen",
                dataIndex: "attachment",
                key: "attachment",
                render: (value, record) => (
                    <Typography.Text>{record.module}</Typography.Text>
                ),
            },
            {
                title: "Versi",
                dataIndex: "version",
                key: "version",
                render: (value, record) => (
                    <Typography.Text>{record.version}</Typography.Text>
                ),
            },
        ],
        [],
    );

    const dataSource = [];

    return (
        <Main
            title="Penerima Bantuan"
            breadcrumbs={[
                {
                    label: "Penerima Bantuan",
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
                        <Link href={`${Route.UpdateBeneficiary}/${data?.id}`}>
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
                            <TextInfo title="No" value="29/SMI/TJSL/2022" />
                            <TextInfo title="Alamat" value={data?.address} />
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
                    <Typography.Title level={5}>
                        Daftar Dokumen Pendukung
                    </Typography.Title>
                }
                style={{ marginTop: "20px" }}
                className="support-document-list"
            >
                <Table columns={columns} dataSource={dataSource} />
            </BoxContainer>
        </Main>
    );
};

export default DetailPage;
