import React from "react";

interface CancelButtonProps {
    addClass?: string;
    url?: string; // New prop for optional redirect URL
}

export const CancelButton: React.FC<CancelButtonProps> = ({
    addClass = "",
    url,
}) => {
    const handleClick = () => {
        if (url) {
            window.location.href = url; // Navigate to the specified URL
        } else {
            window.history.back(); // Fallback to previous page if no URL is provided
        }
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
