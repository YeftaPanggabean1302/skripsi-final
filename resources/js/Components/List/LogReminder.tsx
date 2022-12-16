import { LogReminder } from "@/Modules/Common";
import { Col, Empty, Row, Space, Timeline, Typography } from "antd";
import React from "react";

interface IProps {
    logs?: LogReminder[];
}

const LogReminderList = (props: IProps) => {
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
                                        <Typography.Text
                                            style={{
                                                color: "#999999",
                                                fontSize: "12px",
                                            }}
                                        >
                                            {log.created_at}
                                        </Typography.Text>
                                    </Col>
                                    <Col span={24}>
                                        <Typography.Text
                                            style={{
                                                color: "#7A869A",
                                                fontSize: "12px",
                                            }}
                                        >
                                            {log.description}
                                        </Typography.Text>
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

export default LogReminderList;
