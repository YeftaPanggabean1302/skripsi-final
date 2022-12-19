import { Typography } from "antd";
import React from "react";

interface HeaderTitleProps {
    title: string;
}

const HeaderTitle: React.FC<HeaderTitleProps> = ({ title }) => {
    return (
        <Typography.Title
            level={2}
            style={{
                color: "#007AA9",
                whiteSpace: "nowrap",
                marginTop: "18px",
                fontSize: "20px",
            }}
        >
            {title}
        </Typography.Title>
    );
};

export default HeaderTitle;
