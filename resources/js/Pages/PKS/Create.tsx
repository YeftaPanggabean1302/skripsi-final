import { yupResolver } from "@hookform/resolvers/yup";
import {
    Button,
    Col,
    Form,
    Input,
    Row,
    Select,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Inertia } from "@inertiajs/inertia";
import * as yup from "yup";

import { Main } from "@/Layouts/Main";

import BoxContainer from "@/Components/Container/BoxContainer";
import Container from "@/Components/Container/Container";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import HeaderTitle from "@/Components/Text/HeaderTitle";
import { EndpointRoute, Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import {
    PKSDocumentStatus,
    TCreatePKS,
    TDataPKS,
    TPKSDocument,
} from "@/Modules/PKS";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { PlusOutlined } from "@ant-design/icons";
import { Link } from "@inertiajs/inertia-react";
import UploadFileInput from "@/Components/Form/Inputs/UploadFileInput";
import { Rule } from "antd/lib/form";
import Axios from "axios";
import { TDataProposalDetail } from "@/Modules/Proposals";

const schema: yup.SchemaOf<TCreatePKS> = yup.object().shape({
    about: yup.string(),
    pic_name2: yup.string(),
    number_pks: yup.string(),
    upload_file: yup.string(),
    proposal_number: yup.string(),
});

const yupSync = {
    async validator({ field }, value) {
        await schema.validateSyncAt(field.split(".")[0], {
            [field.split(".")[0]]: value,
        });
    },
} as unknown as Rule;

const CreatePKS = (): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [proposals, setProposals] = useState([]);
    const [selectedProposal, setSelectedProposal] = useState<string>("");

    const onSubmit = (pks) => {
        return Inertia.post(EndpointRoute.CreatePKS, pks);
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const saveHandler = () => null;

    const sendHandler = () => null;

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
                colon={false}
                style={{ width: "100%" }}
                onFinish={onSubmit}
                layout="vertical"
            >
                <Row align="middle" justify="space-between">
                    <HeaderTitle title="Tambah Perjanjian Kerjasama (PKS)" />

                    <Space direction="horizontal">
                        <Button loading={isLoading} onClick={saveHandler}>
                            Simpan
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
                                        accept=".docx,.doc"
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
