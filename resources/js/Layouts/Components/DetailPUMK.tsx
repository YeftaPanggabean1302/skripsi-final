import React from "react";
type DetailPUMKProps = {
    children: React.ReactNode;
};

const DetailPUMK: React.FC<DetailPUMKProps> = ({ children }) => {
    return (
        <>
            <div
                className="card shadow"
                style={{ borderRadius: "1em", height: "100%" }}
            >
                <div
                    className="card-body"
                    style={{ paddingLeft: "0.5em", paddingTop: "2em" }}
                >
                    {children}
                </div>
            </div>
        </>
    );
};

export default DetailPUMK;
