import React from "react";

type CardForm = {
    children: React.ReactNode;
    addClass?: string;
    addStyle?: {};
};

const defObjc = { borderRadius: "1em", border: "2px solid #c6c6c9" };

const CardNoHeader = ({ children, addClass = "", addStyle = {} }: CardForm) => {
    return (
        <div className="card" style={{ ...addStyle, ...defObjc }}>
            <div className={`card-body ${addClass}`}>{children}</div>
        </div>
    );
};

export default CardNoHeader;
