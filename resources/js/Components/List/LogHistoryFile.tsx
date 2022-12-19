import { TLogAttachment } from "@/Modules/Common";
import { Col, Empty, Row, Space, Timeline, Typography } from "antd";
import React from "react";

interface IProps {
    logs?: Pick<TLogAttachment, "causer_name" | "attachment" | "created_at">[];
}
const LoghistoryFile = (props: IProps) => {
    return (
        <div style={{ flexGrow: 1, position: "relative" }}>
            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                <Timeline className="log-timeline">
                    {props.logs?.length ? (
                        props.logs.map((log, logIdx) => (
                            <Timeline.Item
                                color="#00A0DE"
                                key={`${log.created_at + logIdx}`}
                            >
                                <Row>
                                    <Col span={24}>
                                        <Space>
                                            <Typography.Text
                                                style={{
                                                    color: "var(--blue-primary-5)",
                                                    fontSize: "12px",
                                                }}
                                            >
                                                {log.causer_name}
                                            </Typography.Text>
                                            <Typography.Text
                                                style={{
                                                    color: "#999999",
                                                    fontSize: "12px",
                                                }}
                                            >
                                                {log.created_at}
                                            </Typography.Text>
                                        </Space>
                                    </Col>
                                    <Col span={24}>
                                        <Typography.Link
                                            href={
                                                log.attachment.upload_file_url
                                            }
                                            target="_blank"
                                            type="secondary"
                                            style={{
                                                wordBreak: "break-all",
                                                fontSize: "12px",
                                            }}
                                        >
                                            {log.attachment.upload_file}
                                        </Typography.Link>
                                    </Col>
                                </Row>
                            </Timeline.Item>
                        ))
                    ) : (
                        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
                    )}
                </Timeline>
            </Space>
        </div>
    );
};

export default LoghistoryFile;
