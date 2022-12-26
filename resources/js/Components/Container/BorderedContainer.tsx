import { Card } from "antd";
import { CardProps } from "antd/lib/card";
import classNames from "classnames";
import React from "react";

interface IBorderedContainerProps extends CardProps {
    title: string;
    footerActions?: React.ReactNode[];
    type?: "inner";
    extra?: React.ReactNode;
}

const BorderedContainer: React.FunctionComponent<IBorderedContainerProps> = ({
    children,
    title,
    footerActions,
    type,
    extra,
    ...rest
}) => {
    return (
        <Card
            className={classNames(
                "bordered-container",
                type === "inner" && "inner-container",
            )}
            title={title}
            actions={footerActions}
            extra={extra}
            {...rest}
        >
            {children}
        </Card>
    );
};

export default BorderedContainer;
