import Container from "@/Components/Container/Container";
import MainContent from "@/Components/Container/MainContent";
import { Permission } from "@/Enums/Permission";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TDataStakeholder } from "@/Modules/Stakeholders";
import { TUserInfo } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import { Button, Col, Descriptions, Modal, Row, Space, Typography } from "antd";
import React from "react";

type TPropsStakeholder = {
    data: TDataStakeholder;
    user: TUserInfo;
};

const DetailPage = (props: TPropsStakeholder): JSX.Element => {
    const { data } = props;
    const isUsed = data.inUsed;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeleteStakeholder}/${data.id}`);
    };

    const handleDelete = () => {
        if (!isUsed) {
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
                    onDelete();
                },
            });
        }
    };

    const isHasPermissionEditStakeholder = checkPermission(
        props.user.info.role.permissions,
        Permission.editStakeholder,
    );
    const isHasPermissionDeleteStakeholder = checkPermission(
        props.user.info.role.permissions,
        Permission.hapusStakeholder,
    );
    return (
        <Main title="Detail Stakeholder">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Stakeholder", href: Route.Stakeholders },
                    {
                        label: "Detail Stakeholder",
                        href: `${Route.Stakeholders}/${data.id}`,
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
                                {isHasPermissionEditStakeholder && (
                                    <Button type="ghost">
                                        <Link
                                            href={`${Route.UpdateStakeholder}/${data?.id}`}
                                        >
                                            Edit
                                        </Link>
                                    </Button>
                                )}
                                {isHasPermissionDeleteStakeholder && (
                                    <Button
                                        danger
                                        onClick={handleDelete}
                                        type="primary"
                                    >
                                        Hapus
                                    </Button>
                                )}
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
                                    <Descriptions.Item label="Nama Pengusul">
                                        {`${data.title} ${data.proposer}`}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Jabatan">
                                        {data.department}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="SCR">
                                        {data.scr}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Institusi">
                                        {data.institution}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Direktorat">
                                        {data.directorate}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Alamat">
                                        {data.address}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Divisi SCR">
                                        {data.scr_division}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Group Stakeholder">
                                        {data.stakeholder_group}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="CP Stakeholder">
                                        {data.name}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Status">
                                        {data.is_active ? "Active" : "Inactive"}
                                    </Descriptions.Item>

                                    <Descriptions.Item label="No Tlp">
                                        <Space direction="vertical">
                                            <Typography.Text type="secondary">
                                                {data.phone1}
                                            </Typography.Text>
                                            {data.phone2 && (
                                                <Typography.Text type="secondary">
                                                    {data.phone2}
                                                </Typography.Text>
                                            )}
                                            {data.phone3 && (
                                                <Typography.Text type="secondary">
                                                    {data.phone3}
                                                </Typography.Text>
                                            )}
                                            {data.phone4 && (
                                                <Typography.Text type="secondary">
                                                    {data.phone4}
                                                </Typography.Text>
                                            )}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Mobile">
                                        {data.mobile}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Fax">
                                        <Space direction="vertical">
                                            <Typography.Text type="secondary">
                                                {data.fax1 || "-"}
                                            </Typography.Text>
                                            {data.fax2 && (
                                                <Typography.Text type="secondary">
                                                    {data.fax2}
                                                </Typography.Text>
                                            )}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="Email">
                                        <Space direction="vertical">
                                            <Typography.Text type="secondary">
                                                {data.email1}
                                            </Typography.Text>
                                            {data.email2 && (
                                                <Typography.Text type="secondary">
                                                    {data.email2}
                                                </Typography.Text>
                                            )}
                                            {data.email3 && (
                                                <Typography.Text type="secondary">
                                                    {data.email3}
                                                </Typography.Text>
                                            )}
                                            {data.email4 && (
                                                <Typography.Text type="secondary">
                                                    {data.email4}
                                                </Typography.Text>
                                            )}
                                        </Space>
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
