/* eslint-disable @typescript-eslint/naming-convention */
import React, { forwardRef } from "react";
import { DownOutlined } from "@ant-design/icons";
import {
    Button,
    ColProps,
    Form,
    FormItemProps,
    message,
    Upload,
    UploadProps,
} from "antd";
import { EndpointRoute } from "@/Enums/Route";
import Axios from "axios";
import { useLoading } from "@/Modules/Common";
import { Progress } from "antd";

type UploadFileInputProps = UploadProps &
    FormItemProps & {
        error?: string;
        label?: string;
        labelCol?: ColProps;
        placeholder: string;
        module: string;
        prefix?: string | null;
        fileVersion?: number | null;
        accept?: string;
        uploadProps?: UploadProps;
    };

const UploadFileInput = forwardRef(
    ({
        error,
        label,
        labelCol,
        placeholder,
        onChange,
        module,
        prefix,
        fileVersion,
        accept,
        defaultFileList,
        showUploadList,
        uploadProps,
        ...rest
    }: UploadFileInputProps): JSX.Element => {
        const [fileList, setFileList] = React.useState(defaultFileList || []);
        const { isLoading, setIsLoading } = useLoading();
        const [progress, setProgress] = React.useState(0);

        const mergeUploadProps: UploadProps = {
            accept: accept,
            maxCount: 1,
            customRequest: async (options) => {
                const { file, onSuccess, onProgress, onError } = options;
                const formData = new FormData();
                formData.append("upload_file", file);
                formData.append("module", module ?? "OTHER");
                formData.append("prefix", prefix ?? "OTHER");
                formData.append("version", fileVersion?.toString() ?? "0");

                if (accept) {
                    const acc = accept.split(",");
                    if (
                        !acc.some((str) =>
                            file["name"]
                                .toLowerCase()
                                .includes(str.toLowerCase()),
                        )
                    ) {
                        message.error(`File type must be ${accept}`);
                        return;
                    }
                }

                const config = {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                    onUploadProgress: (progressEvent) => {
                        const percent = Math.floor(
                            (progressEvent.loaded / progressEvent.total) * 100,
                        );
                        setIsLoading(true);
                        setFileList([]);
                        setProgress(percent);
                        if (percent === 100) {
                            setTimeout(() => setProgress(0), 1000);
                        }
                        onProgress({
                            percent:
                                (progressEvent.loaded / progressEvent.total) *
                                100,
                        });
                    },
                };

                try {
                    const res = await Axios.post(
                        EndpointRoute.UploadFile,
                        formData,
                        config,
                    );
                    onChange(res.data.url);
                    setFileList([res.data]);
                    onSuccess(null, res.data);
                    setIsLoading(false);
                } catch (error) {
                    setIsLoading(false);
                    if (error.response?.status === 422) {
                        message.error(
                            error.response.data.errors.upload_file[0],
                        );
                    } else {
                        message.error("Fatal error in uploaded");
                        onError(error);
                        return;
                    }
                }
            },
            onPreview: (file) => window.open(file.preview, "_blank"),
            onRemove: (file) => {
                Axios.delete(
                    `${EndpointRoute.DeleteFile}/${module}/${file.name
                        .split("/")
                        .at(-1)}`,
                ).then((res) => {
                    onChange(res.data);
                    setFileList([]);
                });
            },
            ...uploadProps,
        };

        return (
            <Form.Item
                label={label}
                validateStatus={!!error ? "error" : ""}
                help={error && error}
                labelCol={labelCol}
                {...rest}
            >
                <Upload
                    {...mergeUploadProps}
                    defaultFileList={defaultFileList}
                    accept={accept}
                    fileList={fileList}
                    showUploadList={showUploadList}
                    disabled={isLoading}
                >
                    <Button
                        disabled={rest?.disabled}
                        style={{ color: "#42526E" }}
                    >
                        {placeholder} <DownOutlined />
                    </Button>
                </Upload>
                <div style={{ width: 170 }}>
                    {progress > 0 && <Progress percent={progress} />}
                </div>
            </Form.Item>
        );
    },
);

export default UploadFileInput;
