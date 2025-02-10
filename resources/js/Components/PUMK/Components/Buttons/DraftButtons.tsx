import React from "react";
import { Inertia } from "@inertiajs/inertia";

interface DraftButtonProps {
    addClass?: string;
    url: string; // URL to navigate to
    data?: Record<string, any>; // Data to send to the link
}

export const DraftButton: React.FC<DraftButtonProps> = ({
    addClass = "",
    url,
    data,
}) => {
    const handleClick = () => {
        // Use Inertia to send data as a POST request
        Inertia.post(url, data);
    };

    return (
        <button
            type="button"
            className={`btn btn-secondary-pumk ${addClass}`}
            onClick={handleClick}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
            }}
        >
            Draft
        </button>
    );
};
