import React, { forwardRef } from "react";
import { Button, Col, ColProps, FormItemProps, Row, UploadProps } from "antd";
import UploadFileInput from "./UploadFileInput";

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
                style={{ width: "100%", columnGap: "24px" }}
            >
                <Col>
                    <UploadFileInput
                        style={{ margin: 0 }}
                        ref={ref}
                        {...rest}
                    />
                </Col>
                {templateUrl && (
                    <Col>
                        <Button
                            target="_blank"
                            icon={
                                <img
                                    src="/images/download.svg"
                                    style={{ marginRight: "10px" }}
                                />
                            }
                            style={{
                                color: "#01048A",
                                borderColor: "#01048A",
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
