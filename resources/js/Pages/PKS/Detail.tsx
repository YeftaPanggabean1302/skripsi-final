import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import PKSCard from "@/Components/Detail/PKS/PKSCard";
import PKSHeader from "@/Components/Detail/PKS/PKSHeader";
import SelectInput from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { TDataPKS, TPKSDocument } from "@/Modules/PKS";
import { PlusOutlined } from "@ant-design/icons";
import { Link } from "@inertiajs/inertia-react";
import {
    Button,
    Card,
    Col,
    Row,
    Table,
    TableColumnsType,
    Typography,
} from "antd";
import React from "react";
import {
    IPaginateResponse,
    LogActivity,
    TLogAttachment,
} from "@/Modules/Common";
import { TDataUser } from "@/Modules/User";
import LogActivityList from "@/Components/List/LogActivity";
import LoghistoryFile from "@/Components/List/LogHistoryFile";

const dummyFilter = [
    { value: 1, label: "Satu" },
    { value: 2, label: "Dua" },
];

type TPropsPKS = {
    data: TDataPKS;
    list_beneficiary_documents: IPaginateResponse<TPKSDocument>;
    user: {
        info: TDataUser;
    };
    attachmentLogs: TLogAttachment[];
    logs: LogActivity[];
    download_template_verbal: string;
};

const DetailPage = (props: TPropsPKS): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, list_beneficiary_documents } = props;
    const { permissions } = props.user.info.role;
    const roleId = props.user.info.role.id;
    const roleName = props.user.info.role.name;
    const rolePhaseId = data.phases?.role_id;

    const columns: TableColumnsType<TPKSDocument> = React.useMemo(
        () => [
            {
                title: "Dokumen Pendukung",
                dataIndex: "support_documents_name",
                key: "support_documents_name",
                render: (value, record) => (
                    <Typography.Text type="secondary" underline>
                        {record.support_documents_name}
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
                        <PKSHeader
                            pks={data}
                            permissions={permissions}
                            roleId={roleId}
                            rolePhaseId={rolePhaseId}
                            roleName={roleName}
                            templateVerbalLink={props.download_template_verbal}
                        />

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
                            <Table
                                columns={columns}
                                dataSource={list_beneficiary_documents.items}
                            />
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
                            title="Workflow / Log Feedback PKS"
                        >
                            <SelectInput
                                placeholder="Filter"
                                label=""
                                error=""
                                labelCol={{ xs: 24 }}
                                options={dummyFilter}
                            />

                            <LogActivityList logs={props.logs} />
                        </Card>

                        <Card
                            style={{
                                border: "1px solid #dadada",
                                height: "30rem",
                            }}
                            headStyle={{
                                borderBottom: "1.5px solid #dadada",
                            }}
                            title="Log History File PKS"
                        >
                            <LoghistoryFile logs={props.attachmentLogs} />
                        </Card>
                    </Col>
                </Row>
            </Container>
        </Main>
    );
};

export default DetailPage;
