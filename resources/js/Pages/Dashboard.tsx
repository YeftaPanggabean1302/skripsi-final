import { Typography } from "antd";
import React from "react";
import { Main } from "../Layouts/Main";

const { Title } = Typography;

const Index = (): JSX.Element => {
    return (
        <Main title="APLIKASI ASIK ASIK JOSS" breadcrumbs={[{ label: "Dashboard", href: "/" }]}>
            <Title level={2} className="brand-heading-style-1">
                Dashboard
            </Title>
        </Main>
    );
};

export default Index;
