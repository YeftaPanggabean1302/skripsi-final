import { Inertia } from "@inertiajs/inertia";
import React, { useState } from "react";
import Swal from "sweetalert2";

interface DraftButtonProps {
    addClass?: string;
    data: Record<string, any>;
    url: string;
    onSuccess?: (response: any) => void;
    requiredFields?: string[]; // New prop for required fields
    redirectUrl?: string;
    setFieldError?: (field: string, message: string) => void; // Optional error handler
}

export const DraftButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
    redirectUrl = "/",
    setFieldError = () => {}, // Default to a no-op function if not provided
}: DraftButtonProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateData = () => {
        let errorFound = false;
        let errorMessage = null;

        // Clear previous errors if setFieldError is provided
        if (setFieldError) {
            requiredFields.forEach((field) => setFieldError(field, null)); // Clear previous errors
        }

        for (const field of requiredFields) {
            const fieldValue = data["form"][field];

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
            } else if (Array.isArray(fieldValue) && fieldValue.length === 0) {
                errorMessage = `"${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" is required.`;
            } else if (
                typeof fieldValue === "object" &&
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
            }

            // If there's an error, trigger setFieldError to display it in InputForm (if setFieldError is provided)
            if (errorMessage) {
                errorFound = true;
                if (setFieldError) {
                    // setFieldError(field, errorMessage);
                }
            }
        }

        // return !errorFound;
        return errorMessage;
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        // Validate the form data
        const isValid = validateData();

        if (isValid !== null) {
            // If validation fails, show SweetAlert and stop submission
            Swal.fire({
                title: "Required field!",
                imageUrl: "/images/alert/alert-delete.svg",
                imageWidth: 195,
                imageHeight: 195,
                text: `Field ${isValid}`,
                confirmButtonColor: "#0096F2",
                showConfirmButton: true,
                allowOutsideClick: false,
                allowEscapeKey: false,
                confirmButtonText: "Kembali",
                customClass: {
                    confirmButton: "border-radius-pumk fs-8",
                    title: "fw-bolder fs-5",
                },
            });
            return; // Stop the form submission process
        }

        Swal.fire({
            title: "Apakah Anda Yakin Untuk Masukkan ke Draft?",
            imageUrl: "/images/alert/alert-draft.svg", // Replace with your image URL
            imageWidth: 250,
            imageHeight: 250,
            imageAlt: "Custom Image",
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Simpan!",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-pumk fs-8",
                cancelButton: "border-radius-pumk fs-8",
                title: "fw-bolder fs-5",
            },
        }).then((result) => {
            if (result.isConfirmed) {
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
            }
        });
    };

    return (
        <button
            type="button"
            className={`btn btn-secondary-pumk fs-8 ${addClass}`}
            onClick={handleSubmit}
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
