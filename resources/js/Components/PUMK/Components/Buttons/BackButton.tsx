import React from "react";

interface BackButtonProps {
    addClass?: string;
    redirect?: string;
}

export const BackButton: React.FC<BackButtonProps> = ({
    addClass = "",
    redirect = "",
}) => {
    const handleClick = () => {
        if (redirect == "") {
            window.history.back();
        } else {
            window.location.href = `${redirect}`;
        }
    };

    return (
        <button
            type="button"
            className={`btn btn-secondary fs-8 ${addClass}`}
            onClick={handleClick}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
            }}
        >
            Kembali
        </button>
    );
};
