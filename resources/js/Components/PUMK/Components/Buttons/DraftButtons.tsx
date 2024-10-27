import React from "react";

interface DraftButtonProps {
    addClass?: string;
}

export const DraftButton = ({ addClass = "" }: DraftButtonProps) => {
    return (
        <>
            <button type="reset" className={`btn btn-info ${addClass}`}>
                <i className="fa fa-archive"></i> Draft
            </button>
        </>
    );
};
