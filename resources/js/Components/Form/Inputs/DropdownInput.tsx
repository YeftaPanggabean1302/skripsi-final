import { DownOutlined } from "@ant-design/icons";
import { Button, Card, Dropdown } from "antd";
import React, { useState } from "react";

const DropdownInput = ({ children, label }) => {
    const [open, setOpen] = useState(false);

    return (
        <Dropdown
            trigger={["click"]}
            overlay={<Card size="small">{children}</Card>}
            onVisibleChange={(val) => setOpen(val)}
        >
            <div
                className="prefix-padding"
                style={{
                    position: "relative",
                    minWidth: "10rem",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        width: "46px",
                        height: "40px",
                        zIndex: 1,
                        pointerEvents: "none",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <img
                        src="/images/filter-icon-blue.svg"
                        style={{
                            height: "24px",
                            width: "24px",
                        }}
                    />
                </div>
                <div
                    className={[
                        "ant-picker input-ghost",
                        open ? "ant-picker-focused" : "",
                    ].join(" ")}
                >
                    <span
                        style={{
                            width: "67px",
                            fontSize: "14px",
                            lineHeight: "22px",
                        }}
                    >
                        {label}
                    </span>
                    <DownOutlined className="ant-select-arrow" />
                </div>
            </div>
        </Dropdown>
    );
};

export default DropdownInput;
