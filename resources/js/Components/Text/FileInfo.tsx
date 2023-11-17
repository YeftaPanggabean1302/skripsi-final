import { Space, Typography } from "antd";
import React from "react";

interface IFileInfoProps {
    title?: string;
    label?: string;
    link?: string;
    isBoldLabel?: boolean;
}

const FileInfo: React.FC<IFileInfoProps> = ({
    title,
    label,
    link,
    isBoldLabel = false,
}) => {
    return (
        <Space direction="vertical" size={0}>
            <Typography.Text
                style={{
                    fontSize: "14px",
                    marginBottom: "5px",
                }}
            >
                {isBoldLabel ? <b>{label}</b> : label}
            </Typography.Text>
            <Space size={23} style={{ margin: "10px 0 20px 0" }}>
                <div>
                    <img src="/images/file-text.svg" alt="file" />
                </div>
                {title ? (
                    <div>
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
                    </div>
                ) : (
                    <div>-</div>
                )}
            </Space>
        </Space>
    );
};

export default FileInfo;
