import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React from "react";

const Index = () => {
    const { props } = usePage();

    return (
        <>
            <MainTJSL
                header="Dashboard"
                title=""
                secondTitle=""
                hasSecondTitle={false}
            >
                <></>
            </MainTJSL>
        </>
    );
};

export default Index;
