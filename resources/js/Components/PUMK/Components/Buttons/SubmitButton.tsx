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
    setFieldError?: (field: string, message: string) => void; // Optional error handler
}

export const SubmitButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
    redirectUrl = "/",
    setFieldError = () => {}, // Default to a no-op function if not provided
}: SubmitButtonProps) => {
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
        let errorFound = false;

        // Clear previous errors if setFieldError is provided
        if (setFieldError) {
            requiredFields.forEach((field) => setFieldError(field, null)); // Clear previous errors
        }

        for (const field of requiredFields) {
            const fieldValue = data["form"][field];
            let errorMessage = null;

            // Check for required field validation
            if (fieldValue == null || fieldValue === "") {
                errorMessage = `"${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" is required.`;
            } else if (
                fieldValue instanceof FileList &&
                fieldValue.length === 0
            ) {
                errorMessage = `"${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" is required.`;
            } else if (typeof fieldValue === "string" && !fieldValue.trim()) {
                errorMessage = `"${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" is required.`;
            }

            // If there's an error, trigger setFieldError to display it in InputForm (if setFieldError is provided)
            if (errorMessage) {
                errorFound = true;
                if (setFieldError) {
                    setFieldError(field, errorMessage);
                }
            }
        }

        return !errorFound;
    };

    
    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        // Validate the form data
        const isValid = validateData();

        if (!isValid) {
            // If validation fails, show SweetAlert and stop submission
            Swal.fire({
                title: "Required field!",
                text: "Please fill in all required fields.",
                icon: "error",
                confirmButtonText: "OK",
            });
            return; // Stop the form submission process
        }

        // Set submitting state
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
        <button
            type="button"
            className={`btn btn-success ${addClass}`}
            onClick={handleSubmit}
            disabled={isSubmitting}
        >
            <i className="fa fa-save"></i> Simpan
        </button>
    );
};
