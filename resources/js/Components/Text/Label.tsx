import { Typography } from "antd";
import React from "react";

interface ILabelProps {
    children: React.ReactNode;
}

const Label: React.FC<ILabelProps> = ({ children }) => {
    return (
        <Typography.Text className="label-secondary">
            {children}
        </Typography.Text>
    );
};

export default Label;
