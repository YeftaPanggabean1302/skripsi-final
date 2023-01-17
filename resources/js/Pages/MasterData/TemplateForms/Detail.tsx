import { Link } from "@inertiajs/inertia-react";
import { TTemplateFormDetail } from "@/Modules/TemplateForms";
import {
    Button,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
    Modal,
} from "antd";
import { ExclamationCircleFilled } from "@ant-design/icons";
import React from "react";
import Container from "@/Components/Container/Container";
import DetailText from "@/Components/Detail/DetailText";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TTemplateFormAttachment } from "@/Modules/Attachments";
import { Inertia } from "@inertiajs/inertia";
import MainContent from "@/Components/Container/MainContent";
import { TUserInfo } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

type TPropsTemplateForm = {
    data: TTemplateFormDetail;
    id: number;
    user: TUserInfo;
};

const DetailPage = (props: TPropsTemplateForm): JSX.Element => {
    const { id, data } = props;
    const isUsed = data.inUsed;

    const columns: TableColumnsType<TTemplateFormAttachment> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                sorter: true,
                render: (p, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            {
                title: "Tanggal",
                dataIndex: "updated_at",
                key: "updated_at",
            },
            {
                title: "Versi",
                dataIndex: "version",
                key: "version",
            },
            {
                title: "Lampiran",
                render: (row) => (
                    <Typography.Link href={row.upload_file_url} target="_blank">
                        {row.upload_file}
                    </Typography.Link>
                ),
            },
        ],
        [],
    );

    const deleteHandler = () => {
        if (isUsed) {
            Modal.error({
                title: "Maaf data tidak dapat dihapus karena digunakan pada proses lainnya.",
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
                    Inertia.delete(`${EndpointRoute.DeleteTemplateForm}/${id}`);
                },
            });
        }
    };

    const isHasPermissionEditTemplateForm = checkPermission(
        props.user.info.role.permissions,
        Permission.editTemplateForm,
    );
    const isHasPermissionDeleteSector = checkPermission(
        props.user.info.role.permissions,
        Permission.hapusTemplateForm,
    );

    return (
        <Main title="Detail Template Form">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Master Data",
                        href: null,
                    },
                    {
                        label: "Daftar Template Form",
                        href: `${Route.TemplateForm}`,
                    },
                    {
                        label: "Detail Template Form",
                        href: `${Route.TemplateForm}/${id}`,
                    },
                ]}
            >
                <Row
                    justify="end"
                    style={{
                        width: "100%",
                    }}
                >
                    <Space direction="horizontal" size={10}>
                        {isHasPermissionEditTemplateForm && (
                            <Button type="ghost">
                                <Link
                                    href={`${Route.UpdateTemplateForm}/${data.id}`}
                                >
                                    Edit
                                </Link>
                            </Button>
                        )}
                        {isHasPermissionDeleteSector && (
                            <Button
                                danger
                                onClick={deleteHandler}
                                type="primary"
                            >
                                Hapus
                            </Button>
                        )}
                    </Space>
                </Row>
                <Container>
                    <Space
                        size="large"
                        direction="vertical"
                        style={{ width: "100%" }}
                    >
                        <DetailText title="Nama Template" value={data.name} />
                        <DetailText
                            title="Lampiran"
                            value={
                                <a
                                    href={`/commons/attachment/show/${data.last_revision_file}`}
                                >
                                    {data.last_revision_file}
                                </a>
                            }
                            isItalic
                        />
                        <DetailText
                            title="Status"
                            value={
                                <Tag color={data.is_active ? "green" : "red"}>
                                    {data.is_active ? "Aktif" : "Tidak Aktif"}
                                </Tag>
                            }
                        />
                    </Space>
                </Container>

                <Typography.Title level={5} style={{ marginTop: "60px" }}>
                    Log History File Detail Template Form
                </Typography.Title>
                <Table
                    scroll={{ x: 400 }}
                    columns={columns}
                    rowKey={(record) => record.version.toString()}
                    dataSource={data.attachments}
                    size="large"
                    style={{ marginTop: 24 }}
                />
            </MainContent>
        </Main>
    );
};

export default DetailPage;
