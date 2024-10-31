import React from "react";

interface CancelButtonProps {
    addClass?: string;
}

export const CancelButton: React.FC<CancelButtonProps> = ({
    addClass = "",
}) => {
    const handleClick = () => {
        window.history.back(); // Navigate to the previous page
    };

    return (
        <button
            type="button"
            className={`btn btn-danger ${addClass}`}
            onClick={handleClick}
        >
            <i className="fa fa-ban"></i> Batal
        </button>
    );
};
