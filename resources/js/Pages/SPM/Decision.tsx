import { Main } from "@/Layouts/Main";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Col, Form, Row, Space } from "antd";
import React from "react";
import { useForm } from "react-hook-form";

import { Inertia } from "@inertiajs/inertia";

import Container from "@/Components/Container/Container";
import ControlledFileInput from "@/Components/Form/ControlledInputs/ControlledFileInput";
import ControlledSelectInput from "@/Components/Form/ControlledInputs/ControlledSelectInput";
import ControlledTextAreaInput from "@/Components/Form/ControlledInputs/ControlledTextAreaInput";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { docFileType, useLoading } from "@/Modules/Common";
import { TDataDecisionSPMForm } from "@/Modules/SPM";
import { TUserInfo } from "@/Modules/User";
import { setServerError, useServerError } from "@/Utils/error";
import * as yup from "yup";
import { Role } from "@/Enums/Role";

const schema: yup.SchemaOf<TDataDecisionSPMForm> = yup.object().shape({
    is_approve: yup.boolean().required("Field Keputusan wajib diisi"),
    notes: yup.string().when("is_approve", {
        is: 0,
        then: yup.string().required("Field Feedback wajib diisi"),
    }),
    upload_file: yup.string().when("is_approve", {
        is: 1,
        then: yup.string().required("Field Attachment wajib diisi"),
    }),
    attachment: yup.string(),
    role_id: yup.number(),
    user_ids: yup.array(),
    role_ids: yup.array(),
});

type TDecisionProps = {
    id: string;
    options: Array<string>;
    user: TUserInfo;
    spmType: string;
    currentPhase: {
        data: {
            role_id: string;
            user_id: string | null;
        };
    };
    directorUsers: {
        id: number;
        name: string;
        role: string;
        role_id: string;
    }[];
};

const Decision = (props: TDecisionProps): JSX.Element => {
    const { isLoading, setIsLoading } = useLoading();
    const [form] = Form.useForm();
    const { id } = props;
    const role = props?.user?.info?.role?.name;

    const {
        handleSubmit,
        control,
        formState: { isValid },
        setError,
        watch,
    } = useForm<TDataDecisionSPMForm>({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            role_id: +props.currentPhase?.data?.role_id,
        },
    });

    const onSubmit = handleSubmit((spm) => {
        setIsLoading(true);
        spm.attachment = spm.upload_file;
        spm.upload_file = undefined;
        spm.role_ids = props.directorUsers
            ?.filter((directorUser) => spm.user_ids?.includes(directorUser.id))
            ?.map((director) => +director.role_id);

        return Inertia.post(`${Route.SPM}/${props?.id}/spm-approval`, spm, {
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
        Inertia.get(`${Route.SPM}/${props?.id}`);
    };

    const isApproveOption = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Diterima",
                value: 1,
            },
            {
                label: "Feedback",
                value: 0,
            },
        ];
    }, []);

    const directorOptions = props.directorUsers.map((user) => ({
        value: user.id,
        label: `${user.name} - ${user.role}`,
    }));

    const isShowDirectorInput = props.spmType === "2" || props.spmType === "3";

    const isSelectedDirectorDisabled =
        watch("user_ids")?.length === +props.spmType;

    const isShowUploadFile =
        role === Role.TJSL_FUNCTION_HEAD ||
        role === Role.DIRECTOR ||
        role === Role.TJSL_COORDINATOR;

    return (
        <Main
            title="Surat Perintah Membayar"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                { label: "Daftar SPM", href: Route.SPM },
                {
                    label: "Detail SPM",
                    href: `${Route.SPM}/${id}`,
                },
                { label: "Keputusan", href: null },
            ]}
        >
            <Form
                form={form}
                labelCol={{ span: 6 }}
                labelAlign="right"
                colon={false}
                style={{ width: "100%", marginTop: "2rem" }}
                onFinish={onSubmit}
                layout="vertical"
            >
                <Container>
                    <Row justify="center">
                        <Col xl={12}>
                            <ControlledSelectInput
                                name="is_approve"
                                label="Keputusan"
                                placeholder="Pilih Keputusan"
                                control={control}
                                options={isApproveOption}
                                labelCol={{ xs: 24 }}
                                disabled={isLoading}
                            />
                        </Col>
                    </Row>

                    {watch("is_approve") === 1 && (
                        <>
                            {isShowDirectorInput && (
                                <Row justify="center">
                                    <Col xl={12}>
                                        <ControlledSelectInput
                                            name="user_ids"
                                            label="Direktur"
                                            placeholder="Pilih Direktur"
                                            control={control}
                                            options={directorOptions}
                                            labelCol={{ xs: 24 }}
                                            disabled={
                                                isLoading ||
                                                isSelectedDirectorDisabled
                                            }
                                            mode="multiple"
                                        />
                                    </Col>
                                </Row>
                            )}

                            {!isShowUploadFile && (
                                <Row justify="center">
                                    <Col xl={12}>
                                        <ControlledFileInput
                                            placeholder="Upload File"
                                            label="Lampiran"
                                            control={control}
                                            name="upload_file"
                                            labelCol={{ xs: 24 }}
                                            module="spm"
                                            accept={docFileType}
                                        />
                                    </Col>
                                </Row>
                            )}
                        </>
                    )}

                    {watch("is_approve") === 0 && (
                        <Row justify="center">
                            <Col xl={12}>
                                <ControlledTextAreaInput
                                    control={control}
                                    name="notes"
                                    label="Feedback"
                                    labelCol={{ xs: 24 }}
                                    placeholder="Feedback"
                                    disabled={isLoading}
                                />
                            </Col>
                        </Row>
                    )}
                </Container>

                <Row
                    align="middle"
                    justify="center"
                    style={{ marginTop: "2rem" }}
                >
                    <Col xl={12}>
                        <Space direction="horizontal">
                            <Button
                                type="primary"
                                className="btn-danger"
                                onClick={cancelHandler}
                            >
                                Batal
                            </Button>

                            <Button
                                loading={isLoading}
                                disabled={!isValid}
                                type="primary"
                                className="btn-success"
                                htmlType="submit"
                            >
                                Simpan
                            </Button>
                        </Space>
                    </Col>
                </Row>
            </Form>
        </Main>
    );
};

export default Decision;
