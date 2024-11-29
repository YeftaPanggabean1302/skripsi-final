import React from "react";

interface GenerateButtonProps {
    onClick: () => void; // Define a click event callback
}

const GenerateButton: React.FC<GenerateButtonProps> = ({ onClick }) => {
    return (
        <button
            type="button"
            className="btn btn-success mb-3"
            onClick={onClick}
        >
            Generate
        </button>
    );
};

export default GenerateButton;
