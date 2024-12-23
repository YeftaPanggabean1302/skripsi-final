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
            className={`btn ${btn_type} mb-3`}
            onClick={onClick}
        >
            Generate
        </button>
    );
};

export default GenerateButton;
