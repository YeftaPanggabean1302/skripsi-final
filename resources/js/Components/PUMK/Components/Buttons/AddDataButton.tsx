import Link from "antd/lib/typography/Link";
import React from "react";
import PlusCircleIcon from "../../Icons/plus-circle";

interface AddDataButtonProps {
    label?: string;
    onClick?: () => void;
}

const AddDataButton = ({ label = "Tambah Data", onClick }) => {
    return (
        <>
            <button
                type="button"
                className="btn btn-outline-primary-pumk"
                style={{
                    margin: "0.3em",
                    borderRadius: "8px",
                    fontSize: "14px",
                    padding: "0.56em",
                }}
                onClick={onClick}
            >
                <PlusCircleIcon />
                <span className="ml-1">
                    {label}
                </span>
            </button>
        </>
    );
};

export default AddDataButton;
