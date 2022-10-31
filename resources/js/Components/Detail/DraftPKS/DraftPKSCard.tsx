import { TDataDetailDraftPKS } from "@/Modules/DraftPKS";
import { Card, Col, Row, Typography } from "antd";
import React from "react";

interface IDraftPKSCardProps {
    pks: TDataDetailDraftPKS;
}

const DraftPKSCard: React.FC<IDraftPKSCardProps> = ({ pks }) => {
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
                                {pks?.proposal_label}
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
                                href={
                                    pks?.attachment_sheets[
                                        pks?.attachment_sheets?.length - 1
                                    ]?.upload_file_url
                                }
                                italic
                                style={{
                                    color: "#01058A",
                                }}
                            >
                                {
                                    pks?.attachment_sheets[
                                        pks?.attachment_sheets?.length - 1
                                    ]?.upload_file
                                }
                            </Typography.Link>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Card>
    );
};

export default DraftPKSCard;
