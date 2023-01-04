import { Link } from "@inertiajs/inertia-react";
import { TDataSupportDocument } from "../../../Modules/SupportDocument";
import {
    Button,
    Col,
    Descriptions,
    Modal,
    Row,
    Space,
    Tag,
    Typography,
} from "antd";
import React from "react";
import Container from "../../../Components/Container/Container";
import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import MainContent from "@/Components/Container/MainContent";

type TPropsSupportDocument = {
    data: TDataSupportDocument;
};

const DetailPage = (props: TPropsSupportDocument): JSX.Element => {
    const { data } = props;
    const isUsed = data.inUsed;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeleteSupportDocument}/${data.id}`);
    };

    const handleDelete = () => {
        if (isUsed) {
            Modal.error({
                title: "Maaf data tidak dapat dihapus karena digunakan pada master data lainnya.",
            });
        } else {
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
        }
    };

    return (
        <Main title="Detail Dokumen Pendukung">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Master Data",
                        href: null,
                    },
                    {
                        label: "Daftar Dokumen Pendukung",
                        href: Route.SupportDocument,
                    },
                    {
                        label: "Detail Dokumen Pendukung",
                        href: `${Route.SupportDocument}/${data?.id}`,
                    },
                ]}
            >
                <Row gutter={[16, 24]}>
                    <Col span={24}>
                        <Row
                            justify="end"
                            style={{
                                width: "100%",
                            }}
                        >
                            <Space direction="horizontal" size={10}>
                                <Button type="ghost">
                                    <Link
                                        href={`${Route.UpdateSupportDocument}/${data?.id}`}
                                    >
                                        Edit
                                    </Link>
                                </Button>
                                <Button
                                    danger
                                    onClick={handleDelete}
                                    type="primary"
                                >
                                    Hapus
                                </Button>
                            </Space>
                        </Row>
                        <Row className="detail-card">
                            <Col span={24}>
                                <Descriptions
                                    title=""
                                    column={{
                                        xxl: 1,
                                        xl: 1,
                                        lg: 1,
                                        md: 1,
                                        sm: 1,
                                        xs: 1,
                                    }}
                                    colon={false}
                                    labelStyle={{
                                        color: "#919EAB",
                                        width: 200,
                                    }}
                                    bordered
                                >
                                    <Descriptions.Item label="Nama Dokumen">
                                        {data?.name}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Modul">
                                        {data?.module}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Status">
                                        {data?.is_active
                                            ? "Aktif"
                                            : "Tidak Aktif"}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Tipe Dokumen">
                                        {data?.document_types}
                                    </Descriptions.Item>
                                </Descriptions>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
};

export default DetailPage;
