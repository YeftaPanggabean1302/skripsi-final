import React from "react";

type CardForm = {
    children: React.ReactNode;
};

const CardNoHeader = ({ children }: CardForm) => {
    return (
        <div className="card">
            <div className="card-body">{children}</div>
        </div>
    );
};

export default CardNoHeader;
