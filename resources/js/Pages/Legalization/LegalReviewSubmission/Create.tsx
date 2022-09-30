import React from "react";
import {
    Button,
    Row,
    Form,
    Space,
    Input,
    Select,
    Typography,
    Col,
    TableColumnsType,
} from "antd";
import { Inertia } from "@inertiajs/inertia";
import { IPaginateResponse, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Container/Container";
import { EndpointRoute, Route } from "@/Enums/Route";
import BoxContainer from "@/Components/Container/BoxContainer";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import SelectTable from "@/Components/Form/Inputs/SelectTable";

interface ICreateLegalReviewSubmissionsProps {
    list_draft_pks: IPaginateResponse<{
        attachment_sheet: {
            upload_file: string;
            upload_file_url: string;
        };
        beneficiary_company_name: string;
        id: number;
        pks_number: string;
        proposal_title: string;
        status: string;
    }>;
}

const CreateLegalReviewSubmissions = (
    props: ICreateLegalReviewSubmissionsProps,
) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const columns: TableColumnsType<any> = React.useMemo(
        () => [
            {
                title: "Judul Proposal",
                key: "proposal_title",
                dataIndex: "proposal_title",
                sorter: true,
            },
            {
                title: "Sektor",
                key: "beneficiary",
                dataIndex: "beneficiary",
                sorter: true,
            },
            {
                title: "Jumlah (Rp)",
                key: "beneficiary",
                dataIndex: "beneficiary",
                sorter: true,
            },
            {
                title: "Penerima Bantuan",
                key: "beneficiary",
                dataIndex: "beneficiary",
                sorter: true,
            },
            {
                title: "Wilayah",
                key: "beneficiary",
                dataIndex: "beneficiary",
                sorter: true,
            },
        ],
        [],
    );

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(EndpointRoute.LegalReviewSubmissionCreate, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleDraft = async () => {
        await form.validateFields();

        setIsLoading(true);
        const data = form.getFieldsValue();
        Inertia.put(EndpointRoute.LegalReviewSubmissionCreate, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    return (
        <>
            <Main
                title="Tambah Legal Review"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Legal Review", href: Route.LegalReview },
                    { label: "Tambah Legal Review", href: null },
                ]}
            >
                <Form
                    form={form}
                    labelAlign="left"
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={onSubmit}
                    layout="vertical"
                >
                    <Row align="middle" justify="space-between">
                        <HeaderTitle title="Tambah Legal Review" />

                        <Space direction="horizontal">
                            <Button loading={isLoading} onClick={handleDraft}>
                                Draft
                            </Button>
                            <Button
                                loading={isLoading}
                                type="primary"
                                htmlType="submit"
                            >
                                Kirim
                            </Button>
                        </Space>
                    </Row>
                    <Space direction="vertical" style={{ width: "100%" }}>
                        <BoxContainer>
                            <Container>
                                <Row gutter={30}>
                                    <Col md={{ span: 12 }}>
                                        <Form.Item label="No. Pengajuan LR">
                                            <Input />
                                        </Form.Item>
                                        <Form.Item label="Perihal">
                                            <Input.TextArea rows={4} />
                                        </Form.Item>
                                        <Row gutter={30}>
                                            <Col>
                                                <Form.Item label="Lampiran PKS">
                                                    <UploadFileInput
                                                        accept=".docx,.doc"
                                                        module="legal-review-submission"
                                                        error=""
                                                        label=""
                                                        placeholder="Upload File"
                                                        help={undefined}
                                                        style={{ margin: 0 }}
                                                    />
                                                </Form.Item>
                                            </Col>
                                            <Col>
                                                <Form.Item label={<div></div>}>
                                                    <Button
                                                        loading={isLoading}
                                                        type="link"
                                                        href=""
                                                        style={{
                                                            border: "1px solid #01048A",
                                                        }}
                                                    >
                                                        Download Template
                                                    </Button>
                                                </Form.Item>
                                            </Col>
                                        </Row>
                                    </Col>
                                </Row>
                            </Container>
                        </BoxContainer>
                        <BoxContainer
                            title={
                                <Typography.Title level={5}>
                                    Daftar Proposal (Status Draft PKS)
                                </Typography.Title>
                            }
                        >
                            <Form.Item>
                                <SelectTable
                                    columns={columns}
                                    dataSource={props.list_draft_pks.items.map(
                                        (draftPKS) => ({
                                            key: draftPKS.id,
                                            ...draftPKS,
                                        }),
                                    )}
                                />
                            </Form.Item>
                        </BoxContainer>
                    </Space>
                </Form>
            </Main>
        </>
    );
};

export default CreateLegalReviewSubmissions;
