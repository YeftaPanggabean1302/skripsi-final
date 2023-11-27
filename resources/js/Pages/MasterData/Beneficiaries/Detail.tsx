import MainContent from "@/Components/Container/MainContent";
import { Permission } from "@/Enums/Permission";
import { TUserInfo } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Col,
    Descriptions,
    Modal,
    Row,
    Space,
} from "antd";
import React from "react";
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
    user: TUserInfo;
};

const DetailPage = (props: TPropsBeneficiary): JSX.Element => {
    const { data } = props;
    const isUsed = data.inUsed;

    const onDelete = () => {
        Inertia.delete(`${EndpointRoute.DeleteBeneficiary}/${data.id}`);
    };

    const handleDelete = () => {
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
                    onDelete();
                },
            });
        }
    };

    const isHasPermissionEditBeneficiary = checkPermission(
        props.user.info.role.permissions,
        Permission.editPenerimaBantuan,
    );
    const isHasPermissionDeleteBeneficiary = checkPermission(
        props.user.info.role.permissions,
        Permission.hapusPenerimaBantuan,
    );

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
                    justify="end"
                    style={{
                        width: "100%",
                    }}
                >
                    <Space direction="horizontal" size={10}>
                        {isHasPermissionEditBeneficiary && (
                            <Button type="ghost">
                                <Link
                                    href={`${Route.UpdateBeneficiary}/${data?.id}`}
                                >
                                    Edit
                                </Link>
                            </Button>
                        )}
                        {isHasPermissionDeleteBeneficiary && (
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
                            labelStyle={{ color: "#919EAB", width: 200 }}
                            bordered
                        >
                            <Descriptions.Item label="Nama Penerima Bantuan">
                                {data?.company_name}
                            </Descriptions.Item>
                            <Descriptions.Item label="No">
                                {data?.beneficiary_number}
                            </Descriptions.Item>
                            <Descriptions.Item label="Alamat">
                                {data?.address}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nama PIC 1">
                                {data?.pic_name1}
                            </Descriptions.Item>
                            <Descriptions.Item label="Jabatan PIC 1">
                                {data?.position1}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nama Akun Yayasan">
                                {data?.bank_ref_name}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nama Bank">
                                {data?.bank_name}
                            </Descriptions.Item>
                            <Descriptions.Item label="No Rekening">
                                {data?.bank_account_number}
                            </Descriptions.Item>
                            <Descriptions.Item label="Kantor Cabang">
                                {data?.bank_branch_office}
                            </Descriptions.Item>
                        </Descriptions>
                    </Col>
                </Row>
            </MainContent>
        </Main>
    );
};

export default DetailPage;
