import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import GoogleAddress from "@/Components/TJSL/Components/Google/GoogleAddress";
import TestGoogleSearch from "@/Components/TJSL/Components/Google/TestGoogleSearch";
import TestGoogleSearch2 from "@/Components/TJSL/Components/Google/TestGoogleSearch2";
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
                <CardForm formTitle="">
                    <TestGoogleSearch />
                </CardForm>
            </MainTJSL>
        </>
    );
};

export default Index;
