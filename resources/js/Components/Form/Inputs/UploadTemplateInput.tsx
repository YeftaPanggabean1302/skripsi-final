import React, { forwardRef } from "react";
import { Button, Col, ColProps, FormItemProps, Row, UploadProps } from "antd";
import UploadFileInput from "./UploadFileInput";
import DownloadIcon from "@/Components/Icon/DownloadIcon";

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
        templateUrl?: string;
    };

const UploadTemplateInput = forwardRef<HTMLInputElement, UploadFileInputProps>(
    ({ templateUrl, ...rest }, ref) => {
        return (
            <Row
                justify="space-between"
                gutter={[0, 8]}
                style={{ width: "100%", columnGap: "24px" }}
            >
                <Col span={24} lg={{ span: "auto" }}>
                    <UploadFileInput
                        style={{ margin: 0 }}
                        ref={ref}
                        uploadProps={{
                            className: "upload-file-responsive",
                        }}
                        {...rest}
                    />
                </Col>
                {templateUrl && (
                    <Col span={24} lg={{ span: "auto" }}>
                        <Button
                            disabled={rest?.disabled}
                            target="_blank"
                            icon={
                                <DownloadIcon
                                    style={{
                                        verticalAlign: "text-bottom",
                                        marginRight: "4px",
                                    }}
                                />
                            }
                            style={{
                                color: "#007AA9",
                                borderColor: "#007AA9",
                                width: "100%",
                            }}
                            href={templateUrl}
                        >
                            Download Template
                        </Button>
                    </Col>
                )}
            </Row>
        );
    },
);

export default UploadTemplateInput;
