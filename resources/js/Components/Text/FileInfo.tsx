import { Col, Row, Typography } from "antd";
import React from "react";

interface FileInfoProps {
    title: string;
    label: string;
}

const FileInfo: React.FC<FileInfoProps> = ({ title, label }) => {
    return (
        <>
            <Typography.Text
                style={{
                    fontSize: "14px",
                    marginBottom: "5px",
                }}
            >
                {label}
            </Typography.Text>
            <Row style={{ margin: "10px 0 20px 0" }}>
                {title ? (
                    <>
                        <Col span={3}>
                            <img src="/images/file-text.svg" alt="file" />,
                        </Col>
                        <Col span={21}>
                            <Typography.Text
                                style={{
                                    color: "#333333",
                                    fontStyle: "italic",
                                }}
                            >
                                {title}
                            </Typography.Text>
                        </Col>
                    </>
                ) : (
                    "-"
                )}
            </Row>
        </>
    );
};

export default FileInfo;
