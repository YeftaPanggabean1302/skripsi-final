import React from "react";
import { Link } from "@inertiajs/inertia-react";

type CardNested = {
    children: React.ReactNode;
    formTitle: string;
    toolbar?: React.ReactNode;
    addClass?: string;
    style?: React.CSSProperties;
};

export const CardNested: React.FC<CardNested> = ({
    children,
    formTitle,
    toolbar,
    addClass = "",
    style = {},
}) => {
    return (
        <>
            <div className={`card card-rounded ${addClass}`} style={style}>
                <div className="card-header bg-transparent d-flex justify-content-between align-items-center">
                    <div className="card-title font-weight-bold mb-0">
                        {formTitle}
                    </div>
                    {toolbar && <div className="card-toolbar">{toolbar}</div>}
                </div>
                <div className="card-body">{children}</div>
            </div>
        </>
    );
};
