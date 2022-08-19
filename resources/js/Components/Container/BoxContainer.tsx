import Card, { CardProps } from "antd/lib/card/Card";
import React from "react";

interface IBoxContainerProps extends CardProps {
    title?: React.ReactNode;
    children: React.ReactNode;
}

const BoxContainer: React.FC<IBoxContainerProps> = ({
    title,
    children,
    ...rest
}) => {
    return (
        <Card title={title} {...rest}>
            {children}
        </Card>
    );
};

export default BoxContainer;
