import { TLogAttachment } from "@/Modules/Common";
import { Col, Row, Space, Typography } from "antd";
import React from "react";

interface IProps {
    logs: TLogAttachment[];
}
const LoghistoryFile = (props: IProps) => {
    return (
        <Space direction="vertical" size="middle" className="card-scroll">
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
    );
};

export default LoghistoryFile;
