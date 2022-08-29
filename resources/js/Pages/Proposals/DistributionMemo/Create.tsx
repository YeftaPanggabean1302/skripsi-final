import React from "react";
import { Button, Row, Form, Space, Col } from "antd";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Inertia } from "@inertiajs/inertia";
import { useLoading } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import Container from "@/Components/Form/Components/Container";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";



const Create = () => {

    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    // const {
    //     handleSubmit,
    //     control,
    //     setError,
    //     formState: { isValid },
    //     clearErrors,
    // } = useForm<TDataFormProposal>({
    //     mode: "onChange",
    // });

    // const onSubmit = handleSubmit((data) => {
    //     clearErrors();
    //     setIsLoading(true);
    //     Inertia.post(`${EndpointRoute.CreateProposal}`, data, {
    //         onFinish: () => {
    //             setIsLoading(false);
    //         },
    //     });
    // });


    return (
        <>
            <Main
                title="Memo Penyaluran"
                breadcrumbs={[
                    { label: "Memo Penyaluran", href: Route.DistributionMemo },
                    { label: "MEMEK", href: null },
                ]}>

            </Main>
        </>
    );
};

export default Create;
