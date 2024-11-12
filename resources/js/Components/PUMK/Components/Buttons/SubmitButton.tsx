import { Inertia } from "@inertiajs/inertia";
import React, { useState } from "react";
import Swal from "sweetalert2";

interface SubmitButtonProps {
    addClass?: string;
    data: Record<string, any>;
    url: string;
    onSuccess?: (response: any) => void;
    requiredFields?: string[]; // New prop for required fields
    redirectUrl?: string;
}

export const SubmitButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
    redirectUrl = "/",
}: SubmitButtonProps) => {
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // const validateData = () => {
    //     for (const field of requiredFields) {
    //         if (data["form"][field] == null) {
    //             return `Field "${field
    //                 .replace(
    //                     /_./g,
    //                     (match) => " " + match.charAt(1).toUpperCase(),
    //                 )
    //                 .replace(/^./, (match) =>
    //                     match.toUpperCase(),
    //                 )}" is required.`;
    //         } else {
    //             if (data["form"][field] instanceof FileList) {
    //                 // FileList contains files (check if the file list is empty)
    //                 if (data["form"][field].length === 0) {
    //                     return `Field "${field
    //                         .replace(
    //                             /_./g,
    //                             (match) => " " + match.charAt(1).toUpperCase(),
    //                         )
    //                         .replace(/^./, (match) =>
    //                             match.toUpperCase(),
    //                         )}" is required.`;
    //                 }
    //             } else if (typeof data["form"][field] === "string") {
    //                 // Handle text fields (strings)
    //                 const trimmedField = data["form"][field].trim();

    //                 console.log(trimmedField);

    //                 // Check if the text input is empty or just whitespace
    //                 if (!trimmedField || trimmedField == "") {
    //                     return `Field "${field
    //                         .replace(
    //                             /_./g,
    //                             (match) => " " + match.charAt(1).toUpperCase(),
    //                         )
    //                         .replace(/^./, (match) =>
    //                             match.toUpperCase(),
    //                         )}" is required.`;
    //                 }
    //             }
    //         }
    //     }
    //     return null;
    // };

    const validateData = () => {
        const missingFields = [];
    
        for (const field of requiredFields) {
            const formattedFieldName = field
                .replace(/_./g, (match) => " " + match.charAt(1).toUpperCase())
                .replace(/^./, (match) => match.toUpperCase());
    
            if (data["form"][field] == null) {
                missingFields.push(`Field "${formattedFieldName}" is required.`);
            } else {
                if (data["form"][field] instanceof FileList) {
                    if (data["form"][field].length === 0) {
                        missingFields.push(`Field "${formattedFieldName}" is required.`);
                    }
                } else if (typeof data["form"][field] === "string") {
                    const trimmedField = data["form"][field].trim();
                    if (!trimmedField) {
                        missingFields.push(`Field "${formattedFieldName}" is required.`);
                    }
                }
            }
        }
    
        if (missingFields.length > 0) {
            return missingFields.join("\n");
        }
        return null;
    };

    
    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        // Validate the form data
        const validationError = validateData();
        setError(null); // Clear previous errors

        if (validationError) {
            // Show SweetAlert for validation error
            Swal.fire({
                title: "Required field!",
                text: validationError,
                icon: "error",
                confirmButtonText: "OK",
            });
            return; // Stop if validation fails
        }

        // Set loading state
        setIsSubmitting(true);

        // Post the data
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
