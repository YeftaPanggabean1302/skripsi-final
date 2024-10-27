import React from "react";

interface CancelButtonProps {
    addClass?: string;
}

export const CancelButton = ({ addClass = "" }: CancelButtonProps) => {
    return (
        <>
            <button type="reset" className={`btn btn-danger ${addClass}`}>
                <i className="fa fa-ban"></i> Batal
            </button>
        </>
    );
};
