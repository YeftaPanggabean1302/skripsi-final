import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { Permission } from "@/Enums/Permission";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TPropsProgramMonitoringDetail } from "@/Modules/ProgramMonitoring";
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

const DetailPage = (props: TPropsProgramMonitoringDetail) => {
    const { data } = props;

    const permissions = props.user.info.role.permissions;

    const isShowEdit =
        checkPermission(permissions, Permission.editSpmpum) 

    return (
        <>
            <Main
                title="Pemantauan Program"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    {
                        label: "Daftar Pemantauan Program TJSL",
                        href: Route.ProgramMonitoring,
                    },
                    { label: "Detail Pemantauan Program TJSL", href: null },
                ]}
            >
                <Container>
                    <Row gutter={[16, 24]} style={{ marginTop: "2rem" }}>
                        <Col span={18}>
                            <Row>
                                <Col span={12}>
                                    <Typography.Text type="secondary">
                                        Progress Program TJSL :
                                    </Typography.Text>
                                    <Tag
                                        color={"yellow"}
                                        style={{ marginLeft: "0.75rem" }}
                                    >
                                        20 %
                                    </Tag>
                                </Col>
                                <Col span={12} style={{ textAlign: "end" }}>
                                    <Space>
                                        {isShowEdit && (
                                            <Button
                                                type="ghost"
                                                onClick={() =>
                                                    Inertia.visit(
                                                        `${Route.UpdateProgramMonitoring}/${data.spm_data?.spm_id}`,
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
                                                    No Proposal
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?.proposal_number || "-"}
                                                </Typography.Text>
                                            </Col>
                                        </Row>
                                        <Row
                                            gutter={[16, 24]}
                                            style={{ marginBottom: "1rem" }}
                                        >
                                            <Col span={9}>
                                                <Typography.Text type="secondary">
                                                    Judul
                                                </Typography.Text>
                                            </Col>
                                            <Col span={15}>
                                                <Typography.Text>
                                                    {data?. || "-"}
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
