import { Inertia } from "@inertiajs/inertia";
import React, { useState } from "react";

interface SubmitButtonProps {
    addClass?: string;
    data: Record<string, any>;
    url: string;
    onSuccess?: (response: any) => void;
    requiredFields?: string[]; // New prop for required fields
}

export const SubmitButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
}: SubmitButtonProps) => {
    const [error, setError] = useState<string | null>(null);

    const validateData = () => {
        for (const field of requiredFields) {
            if (!data[field]) {
                return `Field "${field}" is required.`;
            }
        }
        return null;
    };

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        const validationError = validateData();

        setError(null); // Clear any previous errors

        if (validationError) {
            alert(validationError); // Alert the validation error
            setError(validationError); // Optionally store the error state
            return; // Stop the submission process if there's an error
        }

        Inertia.post(url, data, {
            onSuccess: (response) => {
                if (onSuccess) {
                    onSuccess(response);
                }
            },
        });
    };

    return (
        <>
            <button
                type="button"
                className={`btn btn-success ${addClass}`}
                onClick={handleSubmit}
            >
                <i className="fa fa-save"></i> Simpan
            </button>
            {error && (
                <div className="error-message" style={{ color: "red" }}>
                    {error}
                </div>
            )}
        </>
    );
};
