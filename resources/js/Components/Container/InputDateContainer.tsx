import { CalendarOutlined } from "@ant-design/icons";
import React from "react";

const InputDateWrapper = ({ children }) => {
    return (
        <label>
            <div
                style={{
                    position: "relative",
                    minWidth: "10rem",
                    display: "flex",
                    flexDirection: "column",
                }}
                className="prefix-padding"
            >
                <div
                    style={{
                        position: "absolute",
                        width: "46px",
                        zIndex: 1,
                        pointerEvents: "none",
                    }}
                >
                    <CalendarOutlined
                        style={{
                            fontSize: "20px",
                            color: "#01058A",
                            padding: "10px 12px 10px 14px",
                        }}
                    />
                </div>
                {children}
            </div>
        </label>
    );
};

export default InputDateWrapper;
