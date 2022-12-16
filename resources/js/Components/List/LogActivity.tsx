import { LogActivity } from "@/Modules/Common";
import { Col, Empty, Row, Space, Typography } from "antd";
import React from "react";

interface IProps {
    logs?: Pick<LogActivity, "causer_name" | "description" | "created_at">[];
}
const LogActivityList = (props: IProps) => {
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
                                <Typography.Text style={{ color: "#7A869A" }}>
                                    {log.description}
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

export default LogActivityList;
