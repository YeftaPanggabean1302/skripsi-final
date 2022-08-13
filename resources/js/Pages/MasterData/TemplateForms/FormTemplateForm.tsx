import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";
import { Main } from "../../../Layouts/Main";

import { Inertia } from "@inertiajs/inertia";

import HeaderTitle from "../../../Components/Text/HeaderTitle";
import { TDataTemplateForm, TFormTemplateForm } from "../../../Modules/TemplateForms";
import * as yup from "yup";
import Container from "../../../Components/Container/Container";
import ControlledSelectInput from "../../../Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledSwitchInput from "../../../Components/Form/ControlledInputs/ControlledSwitchInput";
import { SelectOption } from "../../../Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "../../../Enums/Route";
import { useLoading } from "../../../Modules/Common";
import { setServerError, useServerError } from "../../../Utils/error";
import ControlledFileInput from "../../../Components/Form/ControlledInputs/ControlledFileInput";

const schema: yup.SchemaOf<TFormTemplateForm> = yup.object().shape({
    name: yup.string().required("Field name wajib diisi"),
    attachment: yup.string().required("Field attachment wajib diisi"),
    isActive: yup.string().required("Field status wajib diisi"),
});

type TPropsTemplateForm = {
    data: TDataTemplateForm;
    isUpdate: boolean;
    templateNames: [];
};

const FormSupportDocument = (props: TPropsTemplateForm): JSX.Element => {
    const { data, isUpdate = false, templateNames } = props;
    const { isLoading, setIsLoading } = useLoading();

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        setValue,
        getValues,
    } = useForm<TFormTemplateForm>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {},
    });

    const onSubmit = handleSubmit((templateForm) => {
        if (isUpdate) {
            return Inertia.put(
                `${EndpointRoute.UpdateTemplateForm}/${data.id}`,
                templateForm
            );
        }
        // return Inertia.post(EndpointRoute.CreateTemplateForm, templateForm);
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.get(Route.TemplateForm);
    };

    const templateNameOptions = React.useMemo<SelectOption[]>(() => {
        return templateNames.map((value) => {
            return {
                value: value,
                label: value
            };
        });
    }, []);

    return (
        <Main
            title={`${
                isUpdate ? "Edit Template Form" : "Tambah Template Form"
            }`}
            breadcrumbs={[
                {
                    label: "Daftar Template Form",
                    href: `${Route.TemplateForm}`,
                },
                {
                    label: isUpdate ? "Edit Template" : "Tambah Template",
                    href: isUpdate
                        ? `${Route.UpdateTemplateForm}/${data.id}`
                        : `${Route.CreateTemplateForm}`,
                },
            ]}
        >
            <HeaderTitle
                title={isUpdate ? "Edit Template" : "Tambah Template"}
            />
            <Form
                labelCol={{ span: 6 }}
                labelAlign="right"
                colon={false}
                style={{ width: "100%", marginTop: "2rem" }}
                onFinish={onSubmit}
            >
                <Container>
                    <Row justify="start">
                        <Col xl={12}>
                            <ControlledSelectInput
                                name="name"
                                label="Nama Template"
                                placeholder="Pilih Template Form"
                                control={control}
                                options={templateNameOptions}
                                labelCol={{ xs: 6 }}
                                />
                        </Col>
                    </Row>
                    <Row justify="start">
                        <Col xl={12}>
                            <ControlledFileInput
                                name="attachment"
                                label="Lampiran"
                                placeholder="Tambah File"
                                control={control}
                                options={[]}
                                labelCol={{ xs: 6 }}
                                module="template-forms"
                            />
                        </Col>
                    </Row>
                    <Row justify="start">
                        <Col xl={12}>
                            <ControlledSwitchInput
                                control={control}
                                name="isActive"
                                label="Status"
                            />
                        </Col>
                    </Row>
                </Container>

                <Row align="middle" justify="end" style={{ marginTop: "2rem" }}>
                    <Space direction="horizontal">
                        <Button
                            loading={isLoading}
                            disabled={!isValid}
                            type="primary"
                            className="btn-success"
                            htmlType="submit"
                        >
                            Kirim
                        </Button>
                        <Button
                            type="primary"
                            className="btn-danger"
                            onClick={cancelHandler}
                        >
                            Kembali
                        </Button>
                    </Space>
                </Row>
            </Form>
        </Main>
    );
};

export default FormSupportDocument;
