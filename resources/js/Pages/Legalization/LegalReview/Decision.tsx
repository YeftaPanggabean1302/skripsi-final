import React from "react";
import { Button, Row, Form, Space, Col, Select, Input } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import { TDataFormProposal } from "@/Modules/Proposals";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { decisions, EDecision, TDataLegalReview } from "@/Modules/LegalReview";

const schema: yup.SchemaOf<TDataFormProposal> = yup.object().shape({
    proposal_number: yup.string().required("Field nomor proposal wajib diisi"),
    sector_id: yup.number().required("Field sektor wajib diisi"),
    location_id: yup.number().required("Field lokasi wajib diisi"),
    stakeholder_id: yup.number().nullable(),
    beneficiary_id: yup.number().required("Field penerima bantuan wajib diisi"),
    stakeholderDepartment: yup.string().nullable(),
    title: yup.string().required("Field judul proposal wajib diisi"),
    type: yup.string().required("Field tipe proposal wajib diisi"),
    description: yup.string().required("Field rincian kegiatan wajib diisi"),
    number_of_beneficiary: yup
        .number()
        .required("Field penerima manfaat wajib diisi"),
    proposed_budget: yup.number().required("Field anggaran usulan wajib diisi"),
    need_a_survey: yup.boolean(),
});

type TPropsLegalReviewDecision = {
    data: TDataLegalReview;
};

const Create = (props: TPropsLegalReviewDecision) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const decision = Form.useWatch("decision", form);

    const onSubmit = (payload) => {
        setIsLoading(true);
        Inertia.post(EndpointRoute.CreateProposal, payload, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, () => null);
    });

    const handleCancel = () => {
        // TODO: need to adjust when data is ready
        Inertia.replace(`${Route.LegalReview}/${1}`);
    };

    return (
        <>
            <Main
                title="Legal Review"
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Legal Review", href: Route.LegalReview },
                    {
                        label: "Detail Legal Review",
                        href: `${Route.LegalReview}/${1}`, // TODO: need to adjust when data is ready
                    },
                    { label: "Decision", href: null },
                ]}
            >
                <Container title="Keputusan Legal Review">
                    <Form
                        form={form}
                        labelCol={{ span: 3 }}
                        labelAlign="left"
                        colon={false}
                        style={{ width: "100%" }}
                        onFinish={onSubmit}
                    >
                        <Form.Item label="Keputusan" name="decision">
                            <Select
                                placeholder="Pilih"
                                options={decisions.map((decision) => ({
                                    value: decision,
                                    label: decision,
                                }))}
                            />
                        </Form.Item>
                        {decision === EDecision.Feedback && (
                            <Form.Item label="Feedback" name="feedback">
                                <Input.TextArea />
                            </Form.Item>
                        )}
                        <Row justify="start">
                            <Space>
                                <Button
                                    type="ghost"
                                    disabled={isLoading}
                                    onClick={handleCancel}
                                >
                                    Batalkan
                                </Button>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    loading={isLoading}
                                >
                                    Kirim
                                </Button>
                            </Space>
                        </Row>
                    </Form>
                </Container>
            </Main>
        </>
    );
};

export default Create;
