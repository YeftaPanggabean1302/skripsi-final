import React from "react";

type CardForm = {
    children: React.ReactNode;
    formTitle: string;
    addClass?: string;
    style?: React.CSSProperties;
};

export const CardForm: React.FC<CardForm> = ({
    children,
    formTitle,
    addClass = "",
    style = {},
}) => {
    return (
        <>
            <div className="card card-rounded" style={style}>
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
