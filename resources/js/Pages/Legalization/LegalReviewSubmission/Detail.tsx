import React, { useMemo } from "react";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    Button,
    Col,
    Form,
    Modal,
    Row,
    Space,
    Table,
    TableColumnsType,
    Tag,
    Typography,
} from "antd";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import {
    ELegalReviewSubmissionStatus,
    statusLegalReviewSubmissionColors,
    TDataLegalReviewSubmissionDetail,
    TFormAddPicDh,
} from "@/Modules/LegalReviewSubmission";
import { TDataDraftPKS } from "@/Modules/DraftPKS";
import { IPaginateResponse, useLoading } from "@/Modules/Common";
import CustomTableInput from "@/Components/Form/Inputs/TableSelectInput";
import * as yup from "yup";
import { checkPermission, createYupSync, toCurrency } from "@/Utils/utils";
import { ExclamationCircleFilled } from "@ant-design/icons";
import { TDataUser } from "@/Modules/User";
import { Permission } from "@/Enums/Permission";
import MainContent from "@/Components/Container/MainContent";
import LogSidebar from "@/Components/Sidebar/LogSidebar";
import LogCollapse from "@/Components/Collapse/LogCollapse";
import LogActivityList from "@/Components/List/LogActivity";
import LogReminderList from "@/Components/List/LogReminder";
import LoghistoryFile from "@/Components/List/LogHistoryFile";
import BorderedContainer from "@/Components/Container/BorderedContainer";

type TPropsLegalReviewDetail = {
    data: TDataLegalReviewSubmissionDetail;
    list_draft_pks: IPaginateResponse<TDataDraftPKS>;
    download_template_legal_review_submission: string;
    user_pic_options: SelectOption[];
    user: {
        info: TDataUser;
    };
};

const proposalColumns: TableColumnsType<TDataDraftPKS> = [
    {
        title: "Nomor Draft PKS",
        key: "pks_number",
        dataIndex: "pks_number",
        sorter: true,
    },
    {
        title: "Judul Proposal",
        key: "proposal_title",
        dataIndex: "proposal_title",
        sorter: true,
    },
    {
        title: "Sektor",
        key: "proposal_sector_name",
        dataIndex: "proposal_sector_name",
        sorter: true,
    },
    {
        title: "Jumlah (Rp)",
        key: "proposal_approved_budget",
        dataIndex: "proposal_approved_budget",
        render: (value) => toCurrency(value),
        sorter: true,
    },
    {
        title: "Penerima Bantuan",
        key: "beneficiary_company_name",
        dataIndex: "beneficiary_company_name",
        sorter: true,
    },
    {
        title: "Wilayah (Kota)",
        key: "proposal_location_city",
        dataIndex: "proposal_location_city",
        sorter: true,
    },
];

const DetailPage = (props: TPropsLegalReviewDetail) => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const {
        data,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        list_draft_pks,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        user_pic_options,
    } = props;
    const { permissions } = props.user.info.role;

    const { isLoading, setIsLoading } = useLoading();
    const [showButtonApproval, setShowButtonApproval] = React.useState([
        ELegalReviewSubmissionStatus.APPROVAL_LEGAL_REVIEW_REQUEST,
    ]);

    const schema: yup.SchemaOf<TFormAddPicDh> = yup.object().shape({
        pic_dh_ids: yup
            .array(
                yup.object().shape({
                    pks_id: yup.number().required(),
                    user_id: yup.number().required(),
                }),
            )
            .test({
                message: "Semua Proposal wajib diisi PIC DH",
                test: (arr) => {
                    return (
                        arr?.length ===
                        list_draft_pks.items.filter((pks) =>
                            data.legalReviewSubmissionPksUser?.some(
                                (selectedPks) =>
                                    Number(selectedPks.pks_id) ===
                                    Number(pks.id),
                            ),
                        ).length
                    );
                },
            }),
    });

    const yupSync = createYupSync(schema);

    const proposalColumnsPicDh: TableColumnsType<TDataDraftPKS> = [
        {
            title: "PIC DH",
            key: "pic_dh",
            dataIndex: "pic_dh",
            sorter: true,
            render: (record, row, i) => {
                const pksUser = data.legalReviewSubmissionPksUser.find(
                    (selectedPks) =>
                        Number(selectedPks.pks_id) === Number(row.id),
                );
                if (pksUser) {
                    return <>{pksUser.user_name}</>;
                }
            },
        },
    ];

    const handleSubmitPicDh = (form) => {
        setIsLoading(true);
        return Inertia.post(
            `${Route.LegalReviewSubmission}/${data.id}${EndpointRoute.LegalReviewSubmissionAddPicDh}`,
            form,
            {
                onFinish: () => {
                    setIsLoading(false);
                },
            },
        );
    };

    const handleButtonDelete = () => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(
                    `${EndpointRoute.LegalReviewSubmissionDelete}/${data?.id}`,
                );
            },
        });
    };

    const handleButtonEdit = () => {
        Inertia.visit(`${Route.LegalReviewSubmissionUpdate}/${data.id}`);
    };

    const handleButtonRevision = () => {
        Inertia.visit(`${Route.LegalReviewSubmissionRevision}/${data.id}`);
    };

    const handleButtonFinalUpload = () => {
        Inertia.visit(`${Route.LegalReviewSubmissionFinal}/${data.id}`);
    };

    const hasPermissionApprove = useMemo(
        () =>
            showButtonApproval.some((elem) => elem === data.status) &&
            checkPermission(
                permissions,
                Permission.keputusanPengajuanLegalReview,
            ) &&
            Number(data.phases.role_id) === props.user.info.role.id,
        [],
    );

    const hasPermissionEdit = useMemo(
        () =>
            data.status === ELegalReviewSubmissionStatus.DRAFT &&
            checkPermission(permissions, Permission.editPengajuanLegalReview),
        [],
    );

    const hasPermissionRevision = useMemo(
        () =>
            data.status ===
                ELegalReviewSubmissionStatus.FEEDBACK_LEGAL_REVIEW_REQUEST &&
            data.phases &&
            checkPermission(permissions, Permission.editPengajuanLegalReview),
        [],
    );

    const hasPermissionFinalUpload = useMemo(
        () =>
            data.status ===
                ELegalReviewSubmissionStatus.UPLOAD_LEGAL_REVIEW_REQUEST &&
            checkPermission(
                permissions,
                Permission.uploadPengajuanLegalReviewFinal,
            ),
        [],
    );

    const hasActionsPermission = useMemo(
        () =>
            hasPermissionApprove ||
            hasPermissionEdit ||
            hasPermissionFinalUpload ||
            hasPermissionRevision,
        [],
    );

    return (
        <>
            <Main title="Detail Pengajuan Legal Review">
                <MainContent
                    breadcrumbs={[
                        { label: "Dashboard", href: Route.Dashboard },
                        {
                            label: "Daftar Pengajuan Legal Review",
                            href: Route.LegalReviewSubmission,
                        },
                        { label: "Detail Pengajuan Legal Review", href: null },
                    ]}
                >
                    <Row gutter={[16, 24]}>
                        <Col span={24}>
                            <Space
                                direction="vertical"
                                size="large"
                                style={{ width: "100%" }}
                            >
                                <Space
                                    direction="vertical"
                                    size="large"
                                    style={{ width: "100%" }}
                                >
                                    <Row align="middle">
                                        <Col
                                            span={
                                                hasActionsPermission ? 12 : 24
                                            }
                                        >
                                            <Typography.Text type="secondary">
                                                Status Pengajuan Legal Review :
                                            </Typography.Text>
                                            <Tag
                                                color={
                                                    statusLegalReviewSubmissionColors[
                                                        data.status
                                                    ]
                                                }
                                                style={{
                                                    marginLeft: "0.75rem",
                                                }}
                                            >
                                                {data.status}
                                            </Tag>
                                        </Col>
                                        {hasActionsPermission && (
                                            <Col
                                                span={12}
                                                style={{ textAlign: "end" }}
                                            >
                                                <Space>
                                                    {hasPermissionApprove && (
                                                        <Button
                                                            type="primary"
                                                            onClick={() =>
                                                                Inertia.visit(
                                                                    `${Route.LegalReviewSubmission}/${data.id}${Route.LegalReviewSubmissionApproval}`,
                                                                )
                                                            }
                                                        >
                                                            Persetujuan
                                                            Pengajuan Legal
                                                            Review
                                                        </Button>
                                                    )}
                                                    {hasPermissionEdit && (
                                                        <>
                                                            <Button
                                                                onClick={
                                                                    handleButtonEdit
                                                                }
                                                            >
                                                                Edit
                                                            </Button>
                                                            <Button
                                                                type="primary"
                                                                danger
                                                                onClick={
                                                                    handleButtonDelete
                                                                }
                                                            >
                                                                Hapus
                                                            </Button>
                                                        </>
                                                    )}
                                                    {hasPermissionRevision && (
                                                        <Button
                                                            onClick={
                                                                handleButtonRevision
                                                            }
                                                        >
                                                            Revisi
                                                        </Button>
                                                    )}
                                                    {hasPermissionFinalUpload && (
                                                        <Button
                                                            onClick={
                                                                handleButtonFinalUpload
                                                            }
                                                        >
                                                            Upload Final
                                                        </Button>
                                                    )}
                                                </Space>
                                            </Col>
                                        )}
                                    </Row>

                                    <BorderedContainer
                                        type="inner"
                                        title="Detail Pengajuan Legal Review"
                                    >
                                        <Row gutter={[24, 24]}>
                                            <Col span={24}>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            No. Pengajuan Legal
                                                            Review
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {
                                                                data.submission_number
                                                            }
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Perihal
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Text>
                                                            {data.description}
                                                        </Typography.Text>
                                                    </Col>
                                                </Row>
                                                <Row
                                                    gutter={[16, 24]}
                                                    style={{
                                                        marginBottom: "1rem",
                                                    }}
                                                >
                                                    <Col span={9}>
                                                        <Typography.Text type="secondary">
                                                            Lampiran
                                                        </Typography.Text>
                                                    </Col>
                                                    <Col span={15}>
                                                        <Typography.Link
                                                            style={{
                                                                color: "var(--blue-primary-5)",
                                                                cursor: "pointer",
                                                            }}
                                                            target="_blank"
                                                            href={
                                                                data
                                                                    .attachment_finals
                                                                    ?.length
                                                                    ? data
                                                                          .attachment_finals[0]
                                                                          .upload_file_url
                                                                    : data
                                                                          .attachment_sheets[0]
                                                                          .upload_file_url
                                                            }
                                                            italic
                                                        >
                                                            {data
                                                                .attachment_finals
                                                                ?.length
                                                                ? data
                                                                      .attachment_finals[0]
                                                                      .upload_file
                                                                : data
                                                                      .attachment_sheets[0]
                                                                      .upload_file}
                                                        </Typography.Link>
                                                    </Col>
                                                </Row>
                                                {data.status ===
                                                    ELegalReviewSubmissionStatus.FEEDBACK_LEGAL_REVIEW_REQUEST && (
                                                    <Row
                                                        gutter={[16, 24]}
                                                        style={{
                                                            marginBottom:
                                                                "1rem",
                                                        }}
                                                    >
                                                        <Col span={9}>
                                                            <Typography.Text type="secondary">
                                                                Masukan
                                                            </Typography.Text>
                                                        </Col>
                                                        <Col span={15}>
                                                            <Typography.Text>
                                                                {
                                                                    data
                                                                        .approvals?.[0]
                                                                        .notes
                                                                }
                                                            </Typography.Text>
                                                        </Col>
                                                    </Row>
                                                )}
                                            </Col>
                                        </Row>
                                    </BorderedContainer>
                                </Space>

                                <Form
                                    disabled={isLoading}
                                    onFinish={handleSubmitPicDh}
                                >
                                    <Form.Item style={{ margin: 0 }}>
                                        <BorderedContainer
                                            type="inner"
                                            title="Daftar Proposal yang Diajukan Legal Review"
                                            bodyStyle={{
                                                padding: "0",
                                            }}
                                            extra={
                                                data.status ===
                                                    ELegalReviewSubmissionStatus.ADD_PIC_DH &&
                                                checkPermission(
                                                    permissions,
                                                    Permission.penunjukkanPicLegalReview,
                                                ) && (
                                                    <Button
                                                        type="primary"
                                                        htmlType="submit"
                                                    >
                                                        Kirim
                                                    </Button>
                                                )
                                            }
                                        >
                                            {data.status ===
                                                ELegalReviewSubmissionStatus.ADD_PIC_DH &&
                                            checkPermission(
                                                permissions,
                                                Permission.penunjukkanPicLegalReview,
                                            ) ? (
                                                <Form.Item
                                                    noStyle
                                                    normalize={(value) =>
                                                        value.map((e) => ({
                                                            pks_id: e.id,
                                                            user_id: e.value,
                                                        }))
                                                    }
                                                    name="pic_dh_ids"
                                                    rules={[
                                                        yupSync("pic_dh_ids"),
                                                    ]}
                                                >
                                                    <CustomTableInput
                                                        className="card-table"
                                                        options={
                                                            user_pic_options
                                                        }
                                                        columns={
                                                            proposalColumns
                                                        }
                                                        dataSource={list_draft_pks.items.filter(
                                                            (pks) =>
                                                                data.legalReviewSubmissionPksUser?.some(
                                                                    (
                                                                        selectedPks,
                                                                    ) =>
                                                                        Number(
                                                                            selectedPks.pks_id,
                                                                        ) ===
                                                                        pks.id,
                                                                ),
                                                        )}
                                                        pagination={false}
                                                    />
                                                </Form.Item>
                                            ) : (
                                                <Table
                                                    className="card-table"
                                                    columns={[
                                                        ...proposalColumns,
                                                        ...(data.status ===
                                                            ELegalReviewSubmissionStatus.UPLOAD_LEGAL_REVIEW_REQUEST ||
                                                        data.status ===
                                                            ELegalReviewSubmissionStatus.CREATED_LEGAL_REVIEW
                                                            ? proposalColumnsPicDh
                                                            : []),
                                                    ]}
                                                    dataSource={list_draft_pks.items.filter(
                                                        (pks) =>
                                                            data.legalReviewSubmissionPksUser?.some(
                                                                (selectedPks) =>
                                                                    Number(
                                                                        selectedPks.pks_id,
                                                                    ) ===
                                                                    pks.id,
                                                            ),
                                                    )}
                                                    rowKey="id"
                                                    pagination={false}
                                                />
                                            )}
                                        </BorderedContainer>
                                    </Form.Item>
                                </Form>
                            </Space>
                        </Col>
                    </Row>
                </MainContent>
                <LogSidebar>
                    <LogCollapse>
                        <LogCollapse.Panel
                            header="Workflow/Log Masukan Pengajuan Legal Review"
                            key="1"
                        >
                            <LogActivityList
                                logs={data.activities.map((activity) => ({
                                    causer_name: activity.causer_name,
                                    description: activity.description,
                                    created_at: activity.created_at,
                                }))}
                            />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log History File Pengajuan Legal Review"
                            key="2"
                        >
                            <LoghistoryFile
                                logs={data.attachments.map((attachment) => ({
                                    causer_name: attachment.causer_name,
                                    attachment: {
                                        upload_file: attachment.upload_file,
                                        upload_file_url:
                                            attachment.upload_file_url,
                                    },
                                    created_at: attachment.created_at,
                                }))}
                            />
                        </LogCollapse.Panel>
                        <LogCollapse.Panel
                            header="Log Reminder Pengajuan Legal Review"
                            key="3"
                        >
                            <LogReminderList logs={data.reminder_logs} />
                        </LogCollapse.Panel>
                    </LogCollapse>
                </LogSidebar>
            </Main>
        </>
    );
};

export default DetailPage;
