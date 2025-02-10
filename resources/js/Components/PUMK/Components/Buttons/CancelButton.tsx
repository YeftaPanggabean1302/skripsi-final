import React from "react";

interface CancelButtonProps {
    addClass?: string;
    redirect?: string;
}

export const CancelButton: React.FC<CancelButtonProps> = ({
    addClass = "",
    redirect = "",
}) => {
    const handleClick = () => {
        if (redirect == "") {
            window.history.back();
        } else {
            window.location.href = `${redirect}`;
        }

        // Navigate to the previous page
    };

    return (
        <button
            type="button"
            className={`btn btn-danger ${addClass}`}
            onClick={handleClick}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
            }}
        >
            Batal
        </button>
    );
};
