import { Col, Row, Typography } from "antd";
import React from "react";

interface FileInfoProps {
    title: string;
    label: string;
    link?: string;
}

const FileInfo: React.FC<FileInfoProps> = ({ title, label, link }) => {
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
                            {link ? (
                                <Typography.Link
                                    href={link}
                                    target="_blank"
                                    style={{
                                        color: "#333333",
                                        fontStyle: "italic",
                                    }}
                                >
                                    {title}
                                </Typography.Link>
                            ) : (
                                <Typography.Text
                                    style={{
                                        color: "#333333",
                                        fontStyle: "italic",
                                    }}
                                >
                                    {title}
                                </Typography.Text>
                            )}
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
