import BorderedContainer from "@/Components/Container/BorderedContainer";
import { TDataDetailDraftPKS } from "@/Modules/DraftPKS";
import { Card, Col, Row, Typography } from "antd";
import React from "react";

interface IDraftPKSCardProps {
    pks: TDataDetailDraftPKS;
}

const DraftPKSCard: React.FC<IDraftPKSCardProps> = ({ pks }) => {
    const pksAttachment = pks.attachment_final ?? pks.attachment_sheet;
    return (
        <BorderedContainer type="inner" title="Detail Draft PKS">
            <Row gutter={[24, 24]}>
                <Col span={24}>
                    <Row gutter={[16, 24]} style={{ marginBottom: "1rem" }}>
                        <Col span={9}>
                            <Typography.Text type="secondary">
                                Nomor PKS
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
                                Nomor / Judul Proposal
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
                                href={pksAttachment?.upload_file_url}
                                italic
                                style={{
                                    color: "var(--blue-primary-5)",
                                }}
                            >
                                {pksAttachment?.upload_file}
                            </Typography.Link>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </BorderedContainer>
    );
};

export default DraftPKSCard;
