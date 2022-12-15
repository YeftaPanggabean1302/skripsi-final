import { TLogAttachment } from "@/Modules/Common";
import { Col, Empty, Row, Space, Typography } from "antd";
import React from "react";

interface IProps {
    logs?: Pick<TLogAttachment, "causer_name" | "attachment" | "created_at">[];
}
const LoghistoryFile = (props: IProps) => {
    return (
        <div style={{ flexGrow: 1, position: "relative" }}>
            <Space
                direction="vertical"
                size="middle"
                className="card-scroll"
                style={{ width: "100%" }}
            >
                {props.logs?.length ? (
                    props.logs.map((log, logIdx) => (
                        <Row key={`${log.created_at + logIdx}`}>
                            <Col span={24}>
                                <Space>
                                    <Typography.Text
                                        style={{
                                            color: "var(--blue-primary-1)",
                                        }}
                                    >
                                        {log.causer_name}
                                    </Typography.Text>
                                    <Typography.Text
                                        style={{ color: "#999999" }}
                                    >
                                        {log.created_at}
                                    </Typography.Text>
                                </Space>
                            </Col>
                            <Col span={24}>
                                <Typography.Link
                                    href={log.attachment.upload_file_url}
                                    target="_blank"
                                    type="secondary"
                                    style={{
                                        wordBreak: "break-all",
                                    }}
                                >
                                    {log.attachment.upload_file}
                                </Typography.Link>
                            </Col>
                        </Row>
                    ))
                ) : (
                    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
                )}
            </Space>
        </div>
    );
};

export default LoghistoryFile;
