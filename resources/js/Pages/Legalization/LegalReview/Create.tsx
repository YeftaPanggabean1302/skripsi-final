import React from "react";
import {
    Button,
    Row,
    Form,
    Space,
    Input,
    Select,
    Anchor,
    notification,
} from "antd";
import { Inertia } from "@inertiajs/inertia";
import { allFileType, useLoading } from "@/Modules/Common";
import {
    setAxiosServerError,
    setServerError,
    useServerError,
} from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import { EndpointRoute, Route } from "@/Enums/Route";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import * as yup from "yup";
import { TFormLegalReview } from "@/Modules/LegalReview";
import { createYupSync } from "@/Utils/utils";
import Axios, { AxiosResponse } from "axios";
import { useFetch } from "@/Utils/hooks";
import { TDataUser } from "@/Modules/User";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";

interface ICreateLegalReviewProps {
    user: {
        info: TDataUser;
    };
    select_option_legal_review_submissions: SelectOption[];
    download_template_legal_review: string;
}

interface IFetchDraftPKS {
    data: SelectOption[];
}

interface IFetchDetailPKS {
    data: {
        proposal_number: string;
        attachment_sheets: {
            version?: string;
            upload_file: string;
            upload_file_url: string;
            created_at: string;
            updated_at: string;
        }[];
    };
}

const schema: yup.SchemaOf<TFormLegalReview> = yup.object().shape({
    legal_review_number: yup.string().required("Field nomor wajib diisi"),
    legal_review_submission_id: yup
        .number()
        .required("Field pengajuan legal review wajib diisi"),
    pks_id: yup.number().required("Field nomor proposal wajib diisi"),
    description: yup.string().required("Field description wajib diisi"),
    upload_file: yup.string().required("Field upload file wajib diisi"),
});

const yupSync = createYupSync(schema);

const Create = (props: ICreateLegalReviewProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const watchLegalReviewSubmissionId = Form.useWatch(
        "legal_review_submission_id",
        form,
    );

    const watchPksId = Form.useWatch("pks_id", form);

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.post(EndpointRoute.LegalReviewCreate, data, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    const { data: draftPksData } = useFetch<
        AxiosResponse<IFetchDraftPKS> | undefined
    >(["draft-pks", watchLegalReviewSubmissionId], () =>
        Axios.post(EndpointRoute.SelectOptionsPKSFromSubmission, {
            columns: "pks_number",
            legal_review_submission_id: watchLegalReviewSubmissionId,
            user_id: props.user.info.id,
            is_create: true,
        }),
    );

    const { data: detailPksData } = useFetch<
        AxiosResponse<IFetchDetailPKS> | undefined
    >(["detail-pks", watchPksId], () =>
        Axios.post(EndpointRoute.AutoFieldDetailPKS, {
            pks_id: watchPksId,
        }),
    );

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

    const handleDraft = async (isAutoSave = false) => {
        if (!isAutoSave) {
            await form.validateFields();

            setIsLoading(true);
            const data = form.getFieldsValue();
            Inertia.post(
                EndpointRoute.LegalReviewCreate,
                { ...data, is_draft: true },
                {
                    onFinish: () => {
                        setIsLoading(false);
                    },
                },
            );
        } else {
            setIsLoading(true);
            const data = form.getFieldsValue();

            await Axios.post(EndpointRoute.LegalReviewCreateAutosave, {
                ...data,
                is_draft: true,
            })
                .then((res) => {
                    Inertia.replace(
                        `${Route.LegalReviewCreateAutosave}/${res.data.data.id}`,
                    );
                })
                .catch((err) => {
                    setIsLoading(false);
                    setAxiosServerError(err.response, (key, obj) =>
                        form.setFields([
                            {
                                name: key,
                                errors: [obj.message],
                            },
                        ]),
                    );
                });
        }
    };

    return (
        <>
            <Main title="Tambah Legal Review">
                <MainContent
                    breadcrumbs={[
                        { label: "Legal Review", href: null },
                        {
                            label: "Daftar Legal Review",
                            href: Route.LegalReview,
                        },
                        {
                            label: "Tambah Legal Review",
                            href: Route.LegalReviewCreate,
                        },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        onFinish={onSubmit}
                        layout="vertical"
                        disabled={isLoading}
                    >
                        <ZenContainer title="Tambah Legal Review">
                            <Form.Item
                                name="legal_review_number"
                                label="Nomor"
                                rules={[yupSync("legal_review_number")]}
                            >
                                <Input onBlur={() => handleDraft(true)} />
                            </Form.Item>
                            <Form.Item
                                name="legal_review_submission_id"
                                label="No Memo DSP "
                                rules={[yupSync("legal_review_submission_id")]}
                            >
                                <Select
                                    onChange={() => {
                                        form.setFields([
                                            {
                                                name: "pks_id",
                                                value: undefined,
                                            },
                                        ]);
                                        handleDraft(true);
                                    }}
                                    options={
                                        props.select_option_legal_review_submissions
                                    }
                                />
                            </Form.Item>
                            <Form.Item
                                name="pks_id"
                                label="Nomor / Judul Proposal"
                                rules={[yupSync("pks_id")]}
                            >
                                <Select
                                    options={draftPksData?.data.data}
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>
                            <Form.Item
                                name="description"
                                label="Perihal"
                                rules={[yupSync("description")]}
                            >
                                <Input.TextArea
                                    rows={4}
                                    onBlur={() => handleDraft(true)}
                                />
                            </Form.Item>
                            {detailPksData && (
                                <Form.Item label="Lampiran Draft PKS">
                                    <Anchor
                                        affix={false}
                                        getCurrentAnchor={() =>
                                            detailPksData?.data.data
                                                .attachment_sheets[0]
                                                ?.upload_file_url
                                        }
                                    >
                                        <Anchor.Link
                                            title={
                                                detailPksData?.data.data
                                                    .attachment_sheets[0]
                                                    ?.upload_file || "-"
                                            }
                                            href={
                                                detailPksData?.data.data
                                                    .attachment_sheets[0]
                                                    ?.upload_file_url
                                            }
                                            target="blank"
                                        />
                                    </Anchor>
                                </Form.Item>
                            )}
                            <Form.Item
                                name="upload_file"
                                label="Lampiran Legal Review"
                                rules={[yupSync("upload_file")]}
                            >
                                <UploadTemplateInput
                                    accept={allFileType}
                                    module="legal-review"
                                    prefix="attachment"
                                    placeholder="Tambah File"
                                    templateUrl={
                                        props.download_template_legal_review
                                    }
                                    onChange={() => handleDraft(true)}
                                />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    <Button
                                        type="ghost"
                                        onClick={() => handleDraft(false)}
                                    >
                                        Simpan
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
                        </ZenContainer>
                    </Form>
                </MainContent>
            </Main>
        </>
    );
};

export default Create;
