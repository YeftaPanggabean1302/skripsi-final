import React from "react";
type DetailTJSLProps = {
    children: React.ReactNode;
};

const DetailTJSL: React.FC<DetailTJSLProps> = ({ children }) => {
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

export default DetailTJSL;
