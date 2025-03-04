import React from "react";

type CardForm = {
    children: React.ReactNode;
    formTitle: string;
    addClass?: string;
};

export const CardForm: React.FC<CardForm> = ({
    children,
    formTitle,
    addClass = "",
}) => {
    return (
        <>
            <div className="card card-rounded">
                {/* <div className="card-header">
                    <strong className="card-title">{formTitle}</strong>
                </div> */}
                <div className="card-header-pumk">
                    <div className="fs-6 fw-bold text-primary-pumk">
                        {formTitle}
                    </div>
                </div>
                <div className={`card-body ${addClass}`}>{children}</div>
            </div>
        </>
    );
};
