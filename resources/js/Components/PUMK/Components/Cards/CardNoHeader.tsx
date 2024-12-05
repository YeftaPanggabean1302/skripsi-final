import React from "react";

type CardForm = {
    children: React.ReactNode;
    addClass?: string;
};

const CardNoHeader = ({ children, addClass = "" }: CardForm) => {
    return (
        <div className="card">
            <div className={`card-body ${addClass}`}>{children}</div>
        </div>
    );
};

export default CardNoHeader;
