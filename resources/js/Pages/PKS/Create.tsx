import { Button, Col, Form, Input, Row, Select, Space, Typography } from "antd";
import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import * as yup from "yup";

import { Main } from "@/Layouts/Main";

import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { commonFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { TCreatePKS } from "@/Modules/PKS";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import Axios from "axios";
import { createYupSync } from "@/Utils/utils";

const schema: yup.SchemaOf<TCreatePKS> = yup.object().shape({
    about: yup.string(),
    pic_name2: yup.string(),
    number_pks: yup.string(),
    upload_file: yup.string(),
    proposal_number: yup.string(),
});

const yupSync = createYupSync(schema);

const CreatePKS = (): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const [proposals, setProposals] = useState([]);
    const [selectedProposal, setSelectedProposal] = useState<string>("");

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, (key, obj) =>
            form.setFields([
                {
                    name: key,
                    errors: [obj.message],
                },
            ]),
        );
    });

    const handleSubmit = (pks) => {
        setIsLoading(true);
        return Inertia.post(EndpointRoute.CreatePKS, pks, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const handleDraft = (pks) => {
        setIsLoading(true);
        return Inertia.post(
            EndpointRoute.CreatePKS,
            {
                ...pks,
                is_draft: true,
            },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const handleSearchProposal = (keyword: string) => {
        Axios.post(`${EndpointRoute.SelectOptionsProposals}`, {
            keyword: keyword,
            columns: "proposal_number",
        }).then((res) => {
            setProposals(res.data.data);
        });
    };

    const handleSelectProposal = (id: number) => {
        setSelectedProposal("");
        Axios.post(`${EndpointRoute.GetProposalDetail}/${id}`).then((res) => {
            setSelectedProposal(res.data.data?.data?.beneficiary_company_name);
        });
    };

    return (
        <Main
            title="Daftar Perjanjian Kerjasama (PKS)"
            breadcrumbs={[
                {
                    label: "Dashboard",
                    href: Route.Dashboard,
                },
                {
                    label: "Tambah FPKK",
                    href: null,
                },
            ]}
        >
            <Form
                form={form}
                colon={false}
                style={{ width: "100%" }}
                onFinish={handleSubmit}
                layout="vertical"
            >
                <Row align="middle" justify="space-between">
                    <HeaderTitle title="Tambah Perjanjian Kerjasama (PKS)" />

                    <Space direction="horizontal">
                        <Button
                            loading={isLoading}
                            onClick={handleDraft}
                        ></Button>
                        <Button
                            loading={isLoading}
                            type="primary"
                            htmlType="submit"
                        >
                            Kirim
                        </Button>
                    </Space>
                </Row>
                <BoxContainer
                    title={
                        <Typography.Title level={5}>
                            Detail Surat Perintah Membayar
                        </Typography.Title>
                    }
                >
                    <Container>
                        <Row gutter={30}>
                            <Col md={{ span: 12 }}>
                                <Form.Item label="Nomor" rules={[yupSync]}>
                                    <Input placeholder="436/PKS/WR III/UI/2021" />
                                </Form.Item>
                                <Form.Item
                                    label="Nomor/Judul Proposal"
                                    rules={[yupSync]}
                                >
                                    <Select
                                        showSearch
                                        placeholder="Pilih proposal"
                                        optionFilterProp="label"
                                        onSearch={handleSearchProposal}
                                        onSelect={handleSelectProposal}
                                        options={proposals}
                                    />
                                </Form.Item>
                                <Form.Item
                                    label="Penerima Bantuan"
                                    rules={[yupSync]}
                                >
                                    <Input value={selectedProposal} disabled />
                                </Form.Item>
                            </Col>

                            <Col md={{ span: 12 }}>
                                <Form.Item label="Tentang" rules={[yupSync]}>
                                    <Input.TextArea />
                                </Form.Item>
                                <Form.Item
                                    name="upload_file"
                                    label="Lampiran PKS"
                                    rules={[yupSync]}
                                >
                                    <UploadFileInput
                                        accept={commonFileType}
                                        module="pks"
                                        error=""
                                        label=""
                                        placeholder="Upload File"
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Container>
                </BoxContainer>
            </Form>
        </Main>
    );
};

export default CreatePKS;
