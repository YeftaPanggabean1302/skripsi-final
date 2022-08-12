import axios from "axios";
import React, { forwardRef, LegacyRef } from "react";

import { DownOutlined } from "@ant-design/icons";
import { Button, ColProps, Form, Upload, UploadProps } from "antd";
import { EndpointRoute } from "../../../Enums/Route";
import { RcFile } from "antd/lib/upload";

type UploadFileInputProps = UploadProps & {
    error: string;
    label: string;
    labelCol?: ColProps;
    placeholder: string;
};

const UploadFileInput = forwardRef(
    <T,>(
        {
            error,
            label,
            onChange,
            labelCol,
            placeholder,
            ...rest
        }: UploadFileInputProps,
        ref: LegacyRef<HTMLInputElement>
    ): JSX.Element => {
        const [fileName, setFileName] = React.useState<string>("");

        const handlePreviewFileName = (
            e: React.ChangeEvent<HTMLInputElement>
        ): void => {
            setFileName(e.target.value);
        };

        const handleUploadFile = async (
            file: RcFile
        ) => {
            const formData = new FormData();
            formData.append("file", file);

            const { data } = await axios.post(
                EndpointRoute.UploadFile,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            onChange(data.data?.file_url);
        };

        const uploadProps: UploadProps = {
            onChange({ file }) {
                if (file.status !== "uploading") {
                    handleUploadFile(file.originFileObj)
                }
            },
            defaultFileList: [],
        };

        return (
            <Form.Item
                label={label}
                validateStatus={!!error ? "error" : ""}
                help={error && error}
                labelCol={labelCol}
            >
                <Upload {...uploadProps}>
                    <Button>
                        {placeholder} <DownOutlined />
                    </Button>
                </Upload>
            </Form.Item>
        );
    }
);

export default UploadFileInput;
