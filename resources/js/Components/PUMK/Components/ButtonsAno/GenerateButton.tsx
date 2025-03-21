import React from "react";

interface GenerateButtonProps {
    btn_type?: string;
    onClick: () => void; // Define a click event callback
}

const GenerateButton: React.FC<GenerateButtonProps> = ({
    btn_type = "btn-success",
    onClick,
}) => {
    return (
        <button
            type="button"
            className={`btn fs-8 ${btn_type} mb-3`}
            onClick={onClick}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
            }}
        >
            Buat Tabel
        </button>
    );
};

export default GenerateButton;
