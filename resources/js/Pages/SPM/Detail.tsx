import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { Permission } from "@/Enums/Permission";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    SPMStatus,
    TPropsSPMDetail,
    TSPMProposalBeneficiaryDocument,
} from "@/Modules/SPM";
import { checkPermission } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import {
    Button,
    Card,
    Col,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React from "react";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

const DetailPage = (props: TPropsSPMDetail) => {
    const { data, user } = props;

    const permissions = props.user.info.role.permissions;

    const columns: TableColumnsType<TSPMProposalBeneficiaryDocument> =
        React.useMemo(
            () => [
                {
                    title: "Nama Dokumen Pendukung",
                    dataIndex: "name",
                    key: "name",
                    render: (value, record) => (
                        <Typography.Text type="secondary" underline>
                            {record.document_name}
                        </Typography.Text>
                    ),
                },
                {
                    title: "Lampiran Dokumen",
                    dataIndex: "attachment",
                    key: "attachment",
                    render: (value, record) => (
                        <Typography.Link
                            italic
                            style={{
                                color: "#01058A",
                            }}
                            target="_blank"
                            href={record.document_attachment?.upload_file_url}
                        >
                            {record.document_attachment?.upload_file}
                        </Typography.Link>
                    ),
                },
            ],
            [],
        );

    const dataSource = props?.data?.listBeneficiaryDocuments;

    const getStatusSPMColor = (status: string) => {
        switch (status) {
            case SPMStatus.Draft:
                return "red";
            case SPMStatus.Feedback:
                return "yellow";
            case SPMStatus.Process:
                return "orange";
            case SPMStatus.Approval:
            case SPMStatus.UploadFinal:
            case SPMStatus.Done:
                return "green";
            default:
                return undefined;
        }
    };

    const isShowDecision =
        checkPermission(permissions, Permission.keputusanSpmpum) &&
        data.status === SPMStatus.Approval;

    const isShowEdit =
        checkPermission(permissions, Permission.editSpmpum) &&
        data.status === SPMStatus.Draft &&
        Number(data.spm_data?.created_by) === user.info.id;

    const isShowRevision =
        checkPermission(permissions, Permission.editSpmpum) &&
        data.status === SPMStatus.Feedback &&
        Number(data.spm_data?.created_by) === user.info.id;

    const isShowUploadFinal =
        checkPermission(permissions, Permission.uploadSpmpumFinal) &&
        data.status === SPMStatus.UploadFinal;

    return (
        <>
            <Main
                title="Detail Surat Perintah Membayar"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar SPM", href: Route.SPM },
                    { label: "Detail SPM", href: null },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]} style={{ marginTop: "2rem" }}>
                        <Col span={18}>
                            <Row>
                                <Col span={12}>
                                    <Typography.Text type="secondary">
                                        Status SPM :
                                    </Typography.Text>
                                    <Tag
                                        color={getStatusSPMColor(data.status)}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        {data.status} SPM
                                    </Tag>
                                </Col>
                                <Col span={12} style={{ textAlign: "end" }}>
                                    <Space>
                                        {isShowDecision && (
                                            <Button
                                                type="primary"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.DecisionSPM}/${data.spm_data?.spm_id}`,
                                                    )
                                                }
                                            >
                                                Keputusan SPM
                                            </Button>
                                        )}

                                        {isShowUploadFinal && (
                                            <Button
                                                type="primary"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.SPM}/${data.spm_data?.spm_id}/upload-final`,
                                                    )
                                                }
                                            >
                                                Upload SPM Final
                                            </Button>
                                        )}

                                        {isShowRevision && (
                                            <Button
                                                type="ghost"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.RevisionSPM}/${data.spm_data?.spm_id}`,
                                                    )
                                                }
                                            >
                                                Revisi
                                            </Button>
                                        )}

                                        {isShowEdit && (
                                            <Button
                                                type="ghost"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.UpdateSPM}/${data.spm_data?.spm_id}`,
                                                    )
                                                }
                                            >
                                                Edit
                                            </Button>
                                        )}
                                    </Space>
                                </Col>
                            </Row>
                            <Card
                                style={{
                                    border: "1px solid #dadada",
                                    marginTop: "2rem",
                                }}
                            >
                                <Row>
                                    <Col span={24}>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Nomor
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?.spm_data
                                                        ?.spm_number || "-"}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Nomor / Judul
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?.proposal_name || "-"}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Penerima Bantuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?.spm_data
                                                        ?.beneficiary_name ||
                                                        "-"}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Assessment
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Link
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                    target="_blank"
                                                    href={
                                                        data
                                                            ?.assessment_attachment
                                                            ?.upload_file_url
                                                    }
                                                >
                                                    {data?.assessment_attachment
                                                        ?.upload_file || "-"}
                                                </Typography.Link>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Memo Pengajuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Link
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                    target="_blank"
                                                    href={
                                                        data?.pks_attachment
                                                            ?.upload_file_url
                                                    }
                                                >
                                                    {data?.pks_attachment
                                                        ?.upload_file || "-"}
                                                </Typography.Link>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    FPKK
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Link
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                    target="_blank"
                                                    href={
                                                        data?.fpkk_attachment
                                                            ?.upload_file_url
                                                    }
                                                >
                                                    {data?.fpkk_attachment
                                                        ?.upload_file || "-"}
                                                </Typography.Link>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    BAST
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Link
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                    target="_blank"
                                                    href={
                                                        data?.bast_attachment
                                                            ?.upload_file_url
                                                    }
                                                >
                                                    {data?.bast_attachment
                                                        ?.upload_file || "-"}
                                                </Typography.Link>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Jumlah Bantuan
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    Rp.{data?.payment_amount}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Metode Pembayaran
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {
                                                        data?.spm_data
                                                            ?.payment_type
                                                    }{" "}
                                                    -{" "}
                                                    {
                                                        data?.spm_data
                                                            ?.beneficiary_name
                                                    }{" "}
                                                    {
                                                        data?.beneficiary
                                                            ?.bank_name
                                                    }{" "}
                                                    {
                                                        data?.beneficiary
                                                            ?.bank_branch_office
                                                    }{" "}
                                                    NoRek:{" "}
                                                    {
                                                        data?.beneficiary
                                                            ?.bank_account_number
                                                    }
                                                </Typography.Text>
                                            </Col>
                                        </Row>

                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Lampiran SPM
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Link
                                                    style={{
                                                        color: "#01048A",
                                                    }}
                                                    italic
                                                    target="_blank"
                                                    href={
                                                        data?.spm_attachment
                                                            ?.upload_file_url
                                                    }
                                                >
                                                    {data?.spm_attachment
                                                        ?.upload_file || "-"}
                                                </Typography.Link>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Card>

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
                                    </Row>
                                }
                                style={{ marginTop: "20px" }}
                                className="support-document-list"
                            >
                                <Table
                                    columns={columns}
                                    dataSource={dataSource}
                                />
                            </BoxContainer>
                        </Col>

                        <Col span={6}>
                            <div
                                style={{
                                    border: "1px solid #dadada",
                                }}
                            >
                                <Card
                                    style={{
                                        border: "0px",
                                        borderBottom: "1px solid #dadada",
                                        minHeight: "21rem",
                                    }}
                                    headStyle={{
                                        borderBottom: "1.5px solid #dadada",
                                    }}
                                    title="Workflow/Log Feedback SPM"
                                >
                                    <SelectInput
                                        placeholder="Filter"
                                        label=""
                                        error=""
                                        labelCol={{ xs: 24 }}
                                        options={dummyFilter}
                                    />

                                    <Space direction="vertical" size="middle">
                                        {[
                                            {
                                                id: 1,
                                                actor: "Anda",
                                                action: "Menambahkan Proposal",
                                                date: "13 April 2022",
                                            },
                                            {
                                                id: 2,
                                                actor: "Anda",
                                                action: "Mengupdate Proposal",
                                                date: "14 April 2022",
                                            },
                                        ].map((log) => (
                                            <Row key={log.id}>
                                                <Col span={7}>
                                                    <Typography.Text
                                                        style={{
                                                            color: "#01048A",
                                                        }}
                                                    >
                                                        {log.actor}
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={10}>
                                                    <Typography.Text type="secondary">
                                                        {log.action}
                                                    </Typography.Text>
                                                </Col>
                                                <Col span={7}>
                                                    <Typography.Text type="secondary">
                                                        {log.date}
                                                    </Typography.Text>
                                                </Col>
                                            </Row>
                                        ))}
                                    </Space>
                                </Card>
                                <Card
                                    style={{
                                        border: "0px",
                                        minHeight: "21rem",
                                    }}
                                    headStyle={{
                                        borderBottom: "1.5px solid #dadada",
                                    }}
                                    title="Log History File SPM"
                                ></Card>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </Main>
        </>
    );
};

export default DetailPage;
