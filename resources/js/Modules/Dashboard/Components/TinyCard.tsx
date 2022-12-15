import { Link } from "@inertiajs/inertia-react";
import { Card, Col, Row, Typography } from "antd";
import React from "react";

interface ITinyCardProps {
    title: string;
    linkDetail?: string;
    data: number | string;
    style?: React.CSSProperties;
    icon?: React.ReactNode;
}

const TinyCard = ({ title, linkDetail, data, style, icon }: ITinyCardProps) => (
    <Card style={style}>
        <Row justify="space-between" align="middle">
            <Col>
                <Typography.Text type="secondary">{title}</Typography.Text>
            </Col>
        </Row>

        <Row justify="space-between" align="middle">
            <Col>
                <Typography.Title
                    level={4}
                    style={{
                        color: "#33343E",
                        marginBottom: "6px",
                    }}
                >
                    {data}
                </Typography.Title>
                {linkDetail && (
                    <Link href={linkDetail}>
                        <Typography.Link>Detail</Typography.Link>
                    </Link>
                )}
            </Col>
            <Col>
                {icon}
            </Col>
        </Row>
    </Card>
);
export default TinyCard;
