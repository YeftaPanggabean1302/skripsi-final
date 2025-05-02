import React from "react";

const CollapseContent = ({ isOpen, addClass = "", children }) => {
    return (
        <div
            className={`collapse ${isOpen ? "show" : ""}`}
            style={{ transition: "height 0.3s ease" }}
        >
            <div className={`${addClass}`}>{children}</div>
        </div>
    );
};

export default CollapseContent;
