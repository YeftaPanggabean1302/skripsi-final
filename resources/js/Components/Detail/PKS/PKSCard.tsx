import { PKSStatus, TDataPKS } from "@/Modules/PKS";
import { Card, Col, Row, Typography } from "antd";
import React from "react";

interface IPKSCardProps {
    pks: TDataPKS;
}

const PKSCard: React.FC<IPKSCardProps> = ({ pks }) => {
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
                                {pks?.pks_number || "-"}
                            </Typography.Text>
                        </Col>
                    </Row>
                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                Nomor / Judul
                            </Typography.Text>
                        </Col>
                        <Col span={15}>
                            <Typography.Text>
                                {pks?.proposal_title}
                            </Typography.Text>
                        </Col>
                    </Row>
                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                Penerima Bantuan
                            </Typography.Text>
                        </Col>
                        <Col span={15}>
                            <Typography.Text>
                                {pks?.beneficiary_company_name}
                            </Typography.Text>
                        </Col>
                    </Row>

                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                Tentang
                            </Typography.Text>
                        </Col>
                        <Col span={15}>
                            <Typography.Text>
                                {pks?.description}
                            </Typography.Text>
                        </Col>
                    </Row>

                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                Lampiran PKS
                            </Typography.Text>
                        </Col>
                        <Col span={15}>
                            <Typography.Link
                                target="_blank"
                                href={pks?.attachment_sheet?.upload_file_url}
                                italic
                                style={{
                                    color: "#01058A",
                                }}
                            >
                                {pks?.attachment_sheet?.upload_file}
                            </Typography.Link>
                        </Col>
                    </Row>

                    {pks?.attachment_verbals?.length > 0 && (
                        <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                            <Col span={9}>
                                <Typography.Text type="secondary">
                                    Lampiran Lembar Verbal
                                </Typography.Text>
                            </Col>
                            <Col span={15}>
                                <Typography.Link
                                    target="_blank"
                                    href={
                                        pks?.attachment_verbals[0]
                                            ?.upload_file_url
                                    }
                                    italic
                                    style={{
                                        color: "#01058A",
                                    }}
                                >
                                    {pks?.attachment_verbals[0]?.upload_file}
                                </Typography.Link>
                            </Col>
                        </Row>
                    )}

                    {pks?.attachment_finals?.length > 0 && (
                        <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                            <Col span={9}>
                                <Typography.Text type="secondary">
                                    Lampiran Final Upload PKS
                                </Typography.Text>
                            </Col>
                            <Col span={15}>
                                <Typography.Link
                                    target="_blank"
                                    href={
                                        pks?.attachment_finals[0]
                                            ?.upload_file_url
                                    }
                                    italic
                                    style={{
                                        color: "#01058A",
                                    }}
                                >
                                    {pks?.attachment_finals[0]?.upload_file}
                                </Typography.Link>
                            </Col>
                        </Row>
                    )}

                    {pks.status === PKSStatus.FeedbackPKS && (
                        <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                            <Col span={9}>
                                <Typography.Text type="secondary">
                                    Masukan
                                </Typography.Text>
                            </Col>
                            <Col span={15}>
                                <Typography.Text>
                                    {pks?.approvals.length > 0 &&
                                        pks.approvals[0].notes}
                                </Typography.Text>
                            </Col>
                        </Row>
                    )}
                </Col>
            </Row>
        </Card>
    );
};

export default PKSCard;
