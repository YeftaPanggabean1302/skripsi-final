import React, { forwardRef } from "react";
import { Button, Col, ColProps, FormItemProps, Row, UploadProps } from "antd";
import UploadFileInput from "./UploadFileInput";

type UploadFileInputProps = UploadProps &
    FormItemProps & {
        error: string;
        label: string;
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
            <Row justify="space-between">
                <Col>
                    <UploadFileInput ref={ref} {...rest} />
                </Col>
                {templateUrl && (
                    <Col>
                        <Button
                            type="primary"
                            target="_blank"
                            className="btn-success"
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
