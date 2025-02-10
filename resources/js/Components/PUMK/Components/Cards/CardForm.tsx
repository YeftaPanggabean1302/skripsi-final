import React from "react";

type CardForm = {
    children: React.ReactNode;
    formTitle: string;
};

export const CardForm: React.FC<CardForm> = ({ children, formTitle }) => {
    return (
        <>
            <div className="card card-rounded">
                {/* <div className="card-header">
                    <strong className="card-title">{formTitle}</strong>
                </div> */}
                <div className="card-header-pumk">
                    <div className="fs-6 fw-bold">{formTitle}</div>
                </div>
                <div className="card-body">{children}</div>
            </div>
        </>
    );
};
