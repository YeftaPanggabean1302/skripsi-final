import React from "react";
import { Main } from "../Layouts/Main";

const Index = (): JSX.Element => {
    return (
        <Main
            title="Dashboard"
            breadcrumbs={[{ label: "Dashboard", href: "/" }]}
        >
            dashboard
        </Main>
    );
};

export default Index;
