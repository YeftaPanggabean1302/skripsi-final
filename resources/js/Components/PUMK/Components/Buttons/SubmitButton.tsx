import React from "react";

interface SubmitButtonProps {
    addClass?: string;
}

export const SubmitButton = ({ addClass = "" }: SubmitButtonProps) => {
    return (
        <>
            <button type="reset" className={`btn btn-success ${addClass}`}>
                <i className="fa fa-save"></i> Simpan
            </button>
        </>
    );
};
