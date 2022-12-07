import { TLogAttachment } from "@/Modules/Common";
import { Col, Row, Space, Typography } from "antd";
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
                style={{ position: "absolute" }}
            >
                {props.logs?.map((log, logIdx) => (
                    <Row key={`${log.created_at + logIdx}`}>
                        <Col span={7}>
                            <Typography.Text style={{ color: "#01048A" }}>
                                {log.causer_name}
                            </Typography.Text>
                        </Col>
                        <Col span={10}>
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
                        <Col
                            span={7}
                            style={{
                                paddingLeft: "5px",
                            }}
                        >
                            <Typography.Text type="secondary">
                                {log.created_at}
                            </Typography.Text>
                        </Col>
                    </Row>
                ))}
            </Space>
        </div>
    );
};

export default LoghistoryFile;
