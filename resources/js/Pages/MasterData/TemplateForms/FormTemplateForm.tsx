import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Form, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";

import { Inertia } from "@inertiajs/inertia";

import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextInput from "@/Components/Form/ControlledInputs/ControlledTextInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { EndpointRoute, Route } from "@/Enums/Route";
import {
    allFileType,
    docFileType,
    pdfFileType,
    useLoading,
} from "@/Modules/Common";
import { TDataTemplateForm, TFormTemplateForm } from "@/Modules/TemplateForms";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import MainContent from "@/Components/Container/MainContent";
import ZenContainer from "@/Components/Container/ZenContainer";
import ControlledCheckboxInput from "@/Components/Form/ControlledInputs/ControlledCheckboxInput";

const schema: yup.SchemaOf<TFormTemplateForm> = yup.object().shape({
    name: yup.string().required("Field name wajib diisi"),
    attachment: yup.string().required("Field attachment wajib diisi"),
    isActive: yup.boolean().required("Field status wajib diisi"),
});

type TPropsTemplateForm = {
    data: TDataTemplateForm;
    isUpdate: boolean;
    template_form_options: SelectOption[];
    file_version: number;
};

const FormTemplateForm = (props: TPropsTemplateForm): JSX.Element => {
    const {
        data,
        isUpdate = false,
        template_form_options,
        file_version,
    } = props;
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();

    const { handleSubmit, control, setError, setValue, watch } =
        useForm<TFormTemplateForm>({
            mode: "onChange",
            resolver: yupResolver(schema),
            defaultValues: {
                name: isUpdate ? data.name : null,
                attachment: isUpdate ? data.attachments : null,
                isActive: isUpdate ? data.is_active : true,
            },
        });

    const onSubmit = handleSubmit((templateForm) => {
        setIsLoading(true);
        if (isUpdate) {
            return Inertia.put(
                `${EndpointRoute.UpdateTemplateForm}/${data.id}`,
                templateForm,
                {
                    onFinish: () => {
                        setIsLoading(false);
                    },
                },
            );
        }

        return Inertia.post(EndpointRoute.CreateTemplateForm, templateForm, {
            onFinish: () => {
                setIsLoading(false);
            },
        });
    });

    // Handle Server Validation Errors
    useServerError((error) => {
        setServerError(error, setError);
    });

    const cancelHandler = () => {
        Inertia.get(`${Route.TemplateForm}/${data.id}`);
    };

    const isActiveOnChange = (e) => {
        setValue("isActive", e.target.checked);
    };

    return (
        <Main
            title={`${
                isUpdate ? "Edit Template Form" : "Tambah Template Form"
            }`}
        >
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Template Form", href: Route.TemplateForm },
                    {
                        label: isUpdate ? "Edit Template" : "Tambah Template",
                        href: isUpdate
                            ? `${Route.UpdateTemplateForm}/${data.id}`
                            : `${Route.CreateTemplateForm}`,
                    },
                ]}
            >
                <Form
                    form={form}
                    colon={false}
                    onFinish={onSubmit}
                    layout="vertical"
                    disabled={isLoading}
                >
                    <ZenContainer
                        title={`${!isUpdate ? "Tambah" : "Edit"} Template Form`}
                    >
                        {!isUpdate ? (
                            <ControlledSelectInput
                                name="name"
                                label="Nama Template"
                                placeholder="Pilih Template Form"
                                control={control}
                                options={template_form_options}
                                labelCol={{ xs: 24 }}
                                required
                            />
                        ) : (
                            <ControlledTextInput
                                control={control}
                                name="name"
                                label="Nama Template"
                                placeholder="Nama Template"
                                disabled={true}
                                value={data.name}
                                initialValue={data.name}
                                labelCol={{ xs: 24 }}
                                required
                            />
                        )}
                        {/* <ControlledFileInput
                            name="attachment"
                            label="Lampiran"
                            placeholder="Tambah File"
                            control={control}
                            labelCol={{ xs: 24 }}
                            module="template-form"
                            maxCount={1}
                            prefix="attachment"
                            fileVersion={file_version}
                            accept={allFileType}
                            defaultFileList={
                                data
                                    ? [
                                          {
                                              uid: data?.id.toString(),
                                              name: data?.attachments,
                                              fileName: data?.attachments,
                                              status: "done",
                                              url: `/commons/attachment/show/${data?.attachments}`,
                                          },
                                      ]
                                    : []
                            }
                        /> */}
                        <ControlledCheckboxInput
                            control={control}
                            name="isActive"
                            label="Status"
                            onChange={isActiveOnChange}
                        />
                        <Space direction="horizontal">
                            <Button type="ghost" onClick={cancelHandler}>
                                Batal
                            </Button>
                            <Button
                                loading={isLoading}
                                type="primary"
                                htmlType="submit"
                            >
                                Kirim
                            </Button>
                        </Space>
                    </ZenContainer>
                </Form>
            </MainContent>
        </Main>
    );
};

export default FormTemplateForm;
