import React from "react";

type CardForm = {
    children: React.ReactNode;
    addClass?: string;
};

const CardNoHeader = ({ children, addClass = "" }: CardForm) => {
    return (
        <div
            className="card"
            style={{ borderRadius: "1em", border: "2px solid #c6c6c9" }}
        >
            <div className={`card-body ${addClass}`}>{children}</div>
        </div>
    );
};

export default CardNoHeader;
