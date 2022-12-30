import { Card, Col, Row } from "antd";
import React from "react";

type ZenContainerProps = {
    title: string;
};

const ZenContainer: React.FunctionComponent<ZenContainerProps> = ({
    children,
    title,
}) => {
    return (
        <Card className="zen-container" title={title}>
            <Row>
                <Col
                    span={24}
                    offset={0}
                    lg={{ span: 18, offset: 3 }}
                    xl={{ span: 12, offset: 6 }}
                >
                    {children}
                </Col>
            </Row>
        </Card>
    );
};

export default ZenContainer;
