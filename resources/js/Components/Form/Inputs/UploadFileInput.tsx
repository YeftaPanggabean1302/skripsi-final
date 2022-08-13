import React, { forwardRef, LegacyRef } from "react";
import { DownOutlined } from "@ant-design/icons";
import { Button, ColProps, Form, Upload, UploadProps } from "antd";
import { EndpointRoute } from "../../../Enums/Route";

type UploadFileInputProps = UploadProps & {
    error: string;
    label: string;
    labelCol?: ColProps;
    placeholder: string;
    module?: string;
};

const UploadFileInput = forwardRef(
    (
        { error, label, labelCol, placeholder, onChange, module, ...rest }: UploadFileInputProps,
        ref: LegacyRef<HTMLInputElement>,
    ): JSX.Element => {
        const uploadProps: UploadProps = {
            name: "file",
            action: EndpointRoute.UploadFile,
            data: { module: module },
            headers: {
                // eslint-disable-next-line @typescript-eslint/naming-convention
                "X-CSRF-TOKEN": document
                    .querySelector('meta[name="csrf-token"]')
                    .getAttribute("content"),
                // eslint-disable-next-line @typescript-eslint/naming-convention
                "X-Requested-With": "XMLHttpRequest",
            },
            onChange({ file }) {
                if (file.status !== "uploading") {
                    onChange(file.response.url);
                }
            },
            maxCount: 1,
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
    },
);

export default UploadFileInput;
