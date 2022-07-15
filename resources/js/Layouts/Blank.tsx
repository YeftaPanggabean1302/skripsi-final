import { Row } from "antd";
import React from "react";

type BlankProps = {
    children: React.ReactNode;
    title: string;
};

export const Blank: React.FC<BlankProps> = ({ children, title }) => {
    return (
        <Row
            style={{
                background: "#FAFAFD",
                paddingTop: "6rem",
                minHeight: "100vh",
            }}
        >
            {children}
        </Row>
    );
};
