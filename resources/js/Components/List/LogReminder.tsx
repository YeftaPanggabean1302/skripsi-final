import { LogReminder } from "@/Modules/Common";
import { Col, Empty, Row, Space, Typography } from "antd";
import React from "react";

interface IProps {
    logs?: LogReminder[];
}

const LogReminderList = (props: IProps) => {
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
                            <Col span={10}>
                                <Typography.Text type="secondary">
                                    {log.description}
                                </Typography.Text>
                            </Col>
                            <Col span={7}>
                                <Typography.Text type="secondary">
                                    {log.created_at}
                                </Typography.Text>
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

export default LogReminderList;
