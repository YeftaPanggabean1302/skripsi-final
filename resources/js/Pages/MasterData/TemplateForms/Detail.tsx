import { Link } from "@inertiajs/inertia-react";
import { TDataTemplateForm } from "../../../Modules/TemplateForms";
import {
    Button,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React from "react";
import Container from "../../../Components/Container/Container";
import DetailText from "../../../Components/Detail/DetailText";
import HeaderTitle from "../../../Components/Text/HeaderTitle";
import { Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";

type TPropsTemplateForm = {
    data: TDataTemplateForm;
    id: number;
};

const DetailPage = (props: TPropsTemplateForm): JSX.Element => {
    const { id, data } = props;

    const columns: TableColumnsType<TDataTemplateForm> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                render: (_, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            {
                title: "Tanggal",
                key: "name",
                sorter: true,
                render: (_, record, index) => (
                    <Typography.Text>13 April 2022</Typography.Text>
                ),
            },
            {
                title: "Versi",
                dataIndex: "version",
                key: "version",
                sorter: true,
            },
            {
                title: "Lampiran",
                dataIndex: "attachments",
                key: "attachments",
                sorter: true,
            },
        ],
        []
    );

    return (
        <Main
            title="Detail Template Form"
            breadcrumbs={[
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
                justify="space-between"
                style={{
                    width: "100%",
                }}
            >
                <HeaderTitle title="Detail Template Form" />

                <Space direction="horizontal" size={10}>
                    <Button type="ghost">
                        <Link href={`${Route.UpdateTemplateForm}/${data.id}`}>
                            Edit
                        </Link>
                    </Button>
                    <Button
                        danger
                        // onClick={deleteHandler}
                        type="primary"
                    >
                        Hapus
                    </Button>
                </Space>
            </Row>
            <Container>
                <Space
                    size="large"
                    direction="vertical"
                    style={{ width: "100%" }}
                >
                    <DetailText
                        title="Nama Template"
                        value="Form Screening Awal (FSA)"
                    />
                    <DetailText title="Lampiran" value="fsa.pdf" isItalic />
                    <DetailText
                        title="Status"
                        value={<Tag color="green">Active</Tag>}
                    />
                </Space>
            </Container>

            <Typography.Title level={5} style={{ marginTop: "60px" }}>
                Log History File Detail Template Form
            </Typography.Title>
            <Table
                scroll={{ x: 400 }}
                columns={columns}
                rowKey={(record) => record.id.toString()}
                dataSource={[]}
                size="large"
                style={{ marginTop: 24 }}
            />
        </Main>
    );
};

export default DetailPage;
