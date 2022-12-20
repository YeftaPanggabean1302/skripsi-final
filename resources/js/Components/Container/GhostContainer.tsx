import { Card } from "antd";
import React from "react";

type GhostContainerProps = {
    title: string;
    extra: React.ReactNode;
};
const GhostContainer: React.FunctionComponent<GhostContainerProps> = ({
    children,
    title,
    extra,
}) => {
    return (
        <Card
            className="ghost-container"
            bordered={false}
            title={title}
            extra={extra}
        >
            {children}
        </Card>
    );
};

export default GhostContainer;
