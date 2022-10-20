import { Route } from "@/Enums/Route";
import { MemoStatus, TDataMemo, TStateMemo } from "@/Modules/DistributionMemo";
import { Card, Col, Row, Typography } from "antd";
import React from "react";

interface IDistributionMemoCardProps {
    memo: TDataMemo;
    stateMemo?: TStateMemo;
}

const DistributionMemoCard: React.FC<IDistributionMemoCardProps> = ({
    memo,
    stateMemo,
}) => {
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
                            <Typography.Link
                                href={`/commons${Route.AttachmentShow}/${memo.attachment_url}`}
                                target="_blank"
                                italic
                                style={{
                                    color: "#01058A",
                                }}
                            >
                                {memo?.attachment}
                            </Typography.Link>
                        </Col>
                    </Row>

                    {memo?.status === MemoStatus.Feedback && (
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
                    )}
                </Col>
            </Row>
        </Card>
    );
};

export default DistributionMemoCard;
