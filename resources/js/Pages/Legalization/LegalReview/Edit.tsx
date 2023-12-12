import React, { useMemo } from "react";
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
import { docFileType, useLoading } from "@/Modules/Common";
import { setServerError, useServerError } from "@/Utils/error";
import { Main } from "@/Layouts/Main";
import { EndpointRoute, Route } from "@/Enums/Route";
import UploadTemplateInput from "@/Components/Form/Inputs/UploadTemplateInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import * as yup from "yup";
import {
    ELegalReviewStatus,
    TDataLegalReviewDetail,
    TFormLegalReview,
} from "@/Modules/LegalReview";
import { checkPermission, createYupSync } from "@/Utils/utils";
import { TDataUser } from "@/Modules/User";
import { useFetch } from "@/Utils/hooks";
import Axios, { AxiosResponse } from "axios";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import { Permission } from "@/Enums/Permission";

type TEditLegalReviewProps = {
    data: TDataLegalReviewDetail;
    select_option_legal_review_submissions: SelectOption[];
    user: {
        info: TDataUser;
    };
    download_template_legal_review: string;
};

type TFetchDraftPKS = {
    data: SelectOption[];
};

type TFetchDetailPKS = {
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
};

const schema: yup.SchemaOf<TFormLegalReview> = yup.object().shape({
    legal_review_number: yup.string().required("Field nomor wajib diisi"),
    legal_review_submission_id: yup
        .number()
        .required("Field pengajuan legal review wajib diisi"),
    pks_id: yup.number().required("Field nomor proposal wajib diisi"),
    description: yup.string().required("Field description wajib diisi"),
    upload_file: yup.string().nullable(),
});

const yupSync = createYupSync(schema);

const Edit = (props: TEditLegalReviewProps) => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const { permissions } = props.user.info.role;

    const watchLegalReviewSubmissionId = Form.useWatch(
        "legal_review_submission_id",
        form,
    );

    const watchPksId = Form.useWatch("pks_id", form);

    const { data: draftPksData } = useFetch<
        AxiosResponse<TFetchDraftPKS> | undefined
    >(["draft-pks", watchLegalReviewSubmissionId], () =>
        Axios.post(EndpointRoute.SelectOptionsPKSFromSubmission, {
            columns: "pks_number",
            legal_review_submission_id: watchLegalReviewSubmissionId,
            user_id: props.user.info.id,
        }),
    );

    const { data: detailPksData } = useFetch<
        AxiosResponse<TFetchDetailPKS> | undefined
    >(
        ["detail-pks", watchPksId],
        () =>
            props.data.status !== ELegalReviewStatus.PROCESS_UPDATE_PKS &&
            Axios.post(EndpointRoute.AutoFieldDetailPKS, {
                pks_id: watchPksId,
            }),
    );

    const onSubmit = (data) => {
        setIsLoading(true);
        Inertia.put(
            `${EndpointRoute.LegalReviewUpdate}/${props.data.id}`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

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

    const handleDraft = async () => {
        form.validateFields();

        setIsLoading(true);
        const data = form.getFieldsValue();
        Inertia.put(
            `${EndpointRoute.LegalReviewUpdate}/${props.data.id}`,
            { ...data, is_draft: true },
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const hasPermissionLastStatusEdit = useMemo(
        () =>
            props.data.status === ELegalReviewStatus.PROCESS_UPDATE_PKS &&
            checkPermission(
                permissions,
                Permission.editLegalReviewSetelahLegalReviewSelesai,
            ),
        [props.data.status, permissions, props.user.info.role.id],
    );

    return (
        <>
            <Main title="Edit Legal Review">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        { label: "Legal Review", href: Route.LegalReview },
                        {
                            label: "Detail Review",
                            href: `${Route.LegalReview}/${props.data.id}`,
                        },
                        { label: "Edit Legal Review", href: null },
                    ]}
                >
                    <Form
                        form={form}
                        colon={false}
                        initialValues={{
                            legal_review_number: props.data.legal_review_number,
                            pks_id:
                                props.data.pks_id && Number(props.data.pks_id),
                            legal_review_submission_id:
                                props.data.legal_review_submission_id &&
                                Number(props.data.legal_review_submission_id),
                            description: props.data.description,
                            upload_file: null,
                        }}
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <ZenContainer title="Edit Legal Review">
                            <Form.Item
                                name="legal_review_number"
                                label="Nomor"
                                rules={[yupSync("legal_review_number")]}
                            >
                                <Input />
                            </Form.Item>

                            {!hasPermissionLastStatusEdit && (
                                <>
                                    <Form.Item
                                        name="legal_review_submission_id"
                                        label="No Memo DSP "
                                        rules={[
                                            yupSync(
                                                "legal_review_submission_id",
                                            ),
                                        ]}
                                    >
                                        <Select
                                            onChange={() =>
                                                form.setFields([
                                                    {
                                                        name: "pks_id",
                                                        value: undefined,
                                                    },
                                                ])
                                            }
                                            options={
                                                props.select_option_legal_review_submissions
                                            }
                                            disabled={
                                                props.data.status ===
                                                ELegalReviewStatus.PROCESS_UPDATE_PKS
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
                                            disabled={
                                                props.data.status ===
                                                ELegalReviewStatus.PROCESS_UPDATE_PKS
                                            }
                                        />
                                    </Form.Item>
                                </>
                            )}
                            <Form.Item
                                name="description"
                                label="Perihal"
                                rules={[yupSync("description")]}
                            >
                                <Input.TextArea rows={4} />
                            </Form.Item>
                            {props.data.status !==
                                ELegalReviewStatus.PROCESS_UPDATE_PKS &&
                                detailPksData?.data?.data?.attachment_sheets
                                    ?.length > 0 && (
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
                                                        ?.upload_file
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
                                label={`${
                                    props.data.status ===
                                    ELegalReviewStatus.PROCESS_UPDATE_PKS
                                        ? "Final "
                                        : ""
                                }Lampiran Legal Review`}
                                rules={[yupSync("upload_file")]}
                            >
                                <UploadTemplateInput
                                    accept={
                                        props.data.status ===
                                        ELegalReviewStatus.PROCESS_UPDATE_PKS
                                            ? ".pdf"
                                            : docFileType
                                    }
                                    module="legal-review"
                                    prefix={
                                        props.data.status ===
                                        ELegalReviewStatus.PROCESS_UPDATE_PKS
                                            ? "final"
                                            : "attachment"
                                    }
                                    placeholder="Tambah File"
                                    {...(props.data.attachment_sheets[0]
                                        ?.upload_file &&
                                        props.data.status !==
                                            ELegalReviewStatus.PROCESS_UPDATE_PKS && {
                                            defaultFileList: [
                                                {
                                                    name: props.data
                                                        .attachment_sheets[0]
                                                        ?.upload_file,
                                                    url: props.data
                                                        .attachment_sheets[0]
                                                        ?.upload_file_url,
                                                    uid: props.data
                                                        .attachment_sheets[0]
                                                        ?.upload_file,
                                                    preview:
                                                        props.data
                                                            .attachment_sheets[0]
                                                            ?.upload_file_url,
                                                },
                                            ],
                                        })}
                                    {...(props.data?.attachment_finals[0]
                                        ?.upload_file &&
                                        props.data.status ===
                                            ELegalReviewStatus.PROCESS_UPDATE_PKS && {
                                            defaultFileList: [
                                                {
                                                    name: props.data
                                                        .attachment_finals[0]
                                                        ?.upload_file,
                                                    url: props.data
                                                        .attachment_finals[0]
                                                        ?.upload_file_url,
                                                    uid: props.data
                                                        .attachment_finals[0]
                                                        ?.upload_file,
                                                    preview:
                                                        props.data
                                                            .attachment_finals[0]
                                                            ?.upload_file_url,
                                                },
                                            ],
                                        })}
                                    templateUrl={
                                        props.download_template_legal_review
                                    }
                                />
                            </Form.Item>

                            <Row justify="start">
                                <Space>
                                    {props.data.status !==
                                        ELegalReviewStatus.PROCESS_UPDATE_PKS && (
                                        <Button
                                            type="ghost"
                                            onClick={handleDraft}
                                        >
                                            Simpan
                                        </Button>
                                    )}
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

export default Edit;
