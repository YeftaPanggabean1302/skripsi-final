import * as yup from "yup";
import ContainerForm from "@/Components/Form/Components/Container";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useLoading } from "@/Modules/Common";
import { Button, Col, Form, Row, Upload } from "antd";
import React from "react";
import { TInputTemplateForm } from "@/Modules/TemplateForms";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import { UploadOutlined } from "@ant-design/icons";

// validations
const schema: yup.SchemaOf<TInputTemplateForm> = yup.object().shape({
    name: yup.string().required("Field nama wajib diisi"),
    attachment: yup.string().required("Field lampiran wajib diisi"),
    isActive: yup.boolean(),
});

const Create = (): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [createMore, setCreateMore] = React.useState(false);
    const [form] = Form.useForm();

    const {
        handleSubmit,
        control,
        setError,
        formState: { isValid },
        clearErrors,
        setValue,
        getValues,
    } = useForm<TInputTemplateForm>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            name: "",
            attachment: "",
            isActive: false,
        },
    });

    const onSubmit = () => {
        //
    };

    return (
        <Main
            title={`Tambah Template Form`}
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Data Template Form", href: `${Route.TemplateForm}` },
                { label: "Tambah", href: null },
            ]}
        >
            <ContainerForm title="Tambah Template Form">
                <Form
                    form={form}
                    labelCol={{ span: 3 }}
                    labelAlign="left"
                    colon={false}
                    style={{ width: "100%" }}
                    onFinish={onSubmit}
                    layout="vertical"
                >
                    <Row>
                        <Col span={12}>
                            <ControlledSelectInput
                                name="name"
                                label="Pilih Template"
                                control={control}
                                placeholder="Pilih Template"
                                options={[]}
                            />
                        </Col>
                    </Row>

                    <Row>
                        <Col span={12}>
                            {/* pasang label nya */}
                            <Upload>
                                <Button icon={<UploadOutlined />}>Klik untuk upload</Button>
                            </Upload>
                        </Col>
                    </Row>
                </Form>
            </ContainerForm>
        </Main>
    );
};

export default Create;
