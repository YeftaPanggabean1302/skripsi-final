import React from "react";

interface EditButtonProps {
    label: string;
    addClass?: string;
}

const EditButton = ({ label, addClass = "" }) => {
    return (
        <>
            <button type="reset" className={`btn btn-info ${addClass}`}>
                Edit {label}
            </button>
        </>
    );
};

export default EditButton;
