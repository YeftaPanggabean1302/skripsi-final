import React from "react";

type CardForm = {
    children: React.ReactNode;
    formTitle: string;
};

export const CardForm: React.FC<CardForm> = ({ children, formTitle }) => {
    return (
        <>
            <div className="card">
                <div className="card-header">
                    <strong className="card-title">{formTitle}</strong>
                </div>
                <div className="card-body">{children}</div>
            </div>
        </>
    );
};
