import ContainerForm from "@/Components/Form/Components/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import { Route } from "@/Enums/Route";
import { useLoading } from "@/Modules/Common";
import {
    MemoStatus,
    TDataMemo,
    TDataUploadFinal,
    TStateMemo,
} from "@/Modules/DistributionMemo";
import { Inertia } from "@inertiajs/inertia";
import { Button, Card, Col, Form, Row, Space, Typography } from "antd";
import React from "react";
import { useForm } from "react-hook-form";

interface IDistributionMemoCardProps {
    memo: TDataMemo;
    stateMemo?: TStateMemo;
}

const DistributionMemoCard: React.FC<IDistributionMemoCardProps> = ({
    memo,
    stateMemo,
}) => {
    const { isLoading, setIsLoading } = useLoading();
    const [isOpen, setIsOpen] = React.useState(false);

    const {
        handleSubmit,
        control,
        formState: { isValid },
    } = useForm<TDataUploadFinal>({
        mode: "onChange",
    });

    const handleUploadFormMemoFinal = handleSubmit((data) => {
        setIsLoading(true);
        return Inertia.post(
            `/distribution-memos/${memo?.id}/final-upload`,
            data,
            {
                onFinish: () => {
                    setIsLoading(false);
                    setIsOpen(false);
                },
            },
        );
    });

    const handleCancel = () => {
        setIsOpen(false);
    };

    return (
        <Card
            style={{
                border: "1px solid #dadada",
                marginTop: "2rem",
            }}
        >
            <Row gutter={[24, 24]}>
                <Col span={24}>
                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                No
                            </Typography.Text>
                        </Col>
                        <Col span={15}>
                            <Typography.Text>
                                {memo?.memo_number || "-"}
                            </Typography.Text>
                        </Col>
                    </Row>
                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                Tahapan
                            </Typography.Text>
                        </Col>
                        <Col span={15}>
                            <Typography.Text>
                                {`${memo?.batch} - ${memo?.year}`}
                            </Typography.Text>
                        </Col>
                    </Row>
                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                Perihal
                            </Typography.Text>
                        </Col>
                        <Col span={15}>
                            <Typography.Text>
                                {memo?.description}
                            </Typography.Text>
                        </Col>
                    </Row>

                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                Lampiran Memo
                            </Typography.Text>
                        </Col>
                        <Col span={15}>
                            <Typography.Text
                                italic
                                style={{
                                    color: "#01058A",
                                }}
                            >
                                {memo?.attachment}
                            </Typography.Text>
                        </Col>
                    </Row>

                    {memo?.status === MemoStatus.Feedback && (
                        <>
                            <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                                <Col span={9}>
                                    <Typography.Text type="secondary">
                                        Masukkan
                                    </Typography.Text>
                                </Col>
                                <Col span={15}>
                                    <Typography.Text
                                        italic
                                        style={{
                                            color: "#01058A",
                                        }}
                                    >
                                        {stateMemo?.notes}
                                    </Typography.Text>
                                </Col>
                            </Row>

                            <Row
                                gutter={[16, 24]}
                                style={{
                                    margin: "1rem 0",
                                    backgroundColor: "#e6f7ff",
                                    padding: "10px",
                                }}
                                align="middle"
                                justify="end"
                            >
                                <Col span={15} style={{ flex: 0 }}>
                                    <Button
                                        href={`${Route.UpdateDistributionMemo}/${memo.id}`}
                                        type="primary"
                                        style={{
                                            borderRadius: "2px",
                                        }}
                                    >
                                        Revisi Memo
                                    </Button>
                                </Col>
                            </Row>
                        </>
                    )}

                    {memo?.status === MemoStatus.ApproveMemo &&
                        !memo?.attachment_final_id && (
                            <Row
                                gutter={[16, 24]}
                                style={{
                                    margin: "1rem 0",
                                    backgroundColor: "#E4F8DD",
                                    padding: "10px",
                                }}
                                align="middle"
                                justify="space-between"
                            >
                                <Col span={9}>
                                    <Typography.Text>
                                        Upload Memo Penyaluran Final
                                    </Typography.Text>
                                </Col>
                                <Col span={6} style={{ flex: 0 }}>
                                    <Button
                                        onClick={() => setIsOpen(true)}
                                        type="primary"
                                        icon={<img src="/images/file.svg" />}
                                        style={{
                                            backgroundColor: "#229A16",
                                            borderRadius: "2px",
                                        }}
                                    >
                                        Tambah File
                                    </Button>
                                </Col>
                            </Row>
                        )}

                    {memo?.status === MemoStatus.ApproveMemo && isOpen && (
                        <ContainerForm title="Upload Memo Penyaluran File">
                            <Form
                                labelCol={{ span: 24 }}
                                labelAlign="left"
                                colon={false}
                                style={{ width: "100%" }}
                                onFinish={handleUploadFormMemoFinal}
                                layout="vertical"
                            >
                                <Form.Item
                                    label="Upload Memo Penyaluran Final"
                                    required
                                >
                                    <Typography.Text
                                        type="secondary"
                                        style={{
                                            marginBottom: "10px",
                                            marginTop: "-3px",
                                            display: "block",
                                        }}
                                    >
                                        (Sudah Ditandatangani)
                                    </Typography.Text>
                                    <ControlledFileInput
                                        placeholder="Tambah File"
                                        label=""
                                        control={control}
                                        name="upload_file"
                                        labelCol={{ xs: 24 }}
                                        module="upload_file"
                                        prefix="memo"
                                        fileVersion={1}
                                        accept=".pdf"
                                    />
                                </Form.Item>

                                <Row justify="start">
                                    <Space>
                                        <Button
                                            type="primary"
                                            htmlType="submit"
                                            disabled={!isValid || isLoading}
                                        >
                                            Simpan
                                        </Button>
                                        <Button
                                            type="ghost"
                                            onClick={handleCancel}
                                        >
                                            Batalkan
                                        </Button>
                                    </Space>
                                </Row>
                            </Form>
                        </ContainerForm>
                    )}
                </Col>
            </Row>
        </Card>
    );
};

export default DistributionMemoCard;
