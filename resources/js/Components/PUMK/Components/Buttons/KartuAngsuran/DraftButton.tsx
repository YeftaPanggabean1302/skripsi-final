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
    setFieldError?: (field: string, message: string) => void;
    mode?: string;
    disabled?: boolean;
}

export const DraftButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [],
    redirectUrl = "/",
    setFieldError = () => {},
    mode = "create",
    disabled = false,
}: DraftButtonProps) => {
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Helper function to generate error messages
    const generateErrorMessage = (field: string) => {
        return `"${field
            .replace(/_./g, (match) => " " + match.charAt(1).toUpperCase())
            .replace(/^./, (match) => match.toUpperCase())}" dibutuhkan.`;
    };

    const validateData = () => {
        let errorFound = false;
        let errorMessage = null;

        // Clear previous errors if setFieldError is provided
        if (setFieldError) {
            requiredFields.forEach((field) => setFieldError(field, null));
        }

        for (const field of requiredFields) {
            const fieldValue = data["form"][field];

            // Check for required field validation
            if (fieldValue == null || fieldValue === "") {
                errorMessage = generateErrorMessage(field);
            } else if (
                fieldValue instanceof FileList &&
                fieldValue.length === 0
            ) {
                errorMessage = generateErrorMessage(field);
            } else if (typeof fieldValue === "string" && !fieldValue.trim()) {
                errorMessage = generateErrorMessage(field);
            }

            if (
                field === "total_bayar_ke_SMI" &&
                (fieldValue === "" || fieldValue === "0")
            ) {
                errorMessage = generateErrorMessage(field);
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
                title: "Field yang dibutuhkan!",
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
            return;
        }

        // Check If Table Detail Angsuran Already Generated or not!
        if (data.generate) {
            Swal.fire({
                title: "Field yang dibutuhkan!",
                imageUrl: "/images/alert/alert-delete.svg",
                imageWidth: 195,
                imageHeight: 195,
                text: "Table Detail Angsuran harus diisi terlebih dahulu!",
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
            return;
        }

        setError(null); // Clear previous errors

        Swal.fire({
            title: "Apakah Anda Yakin Untuk Masukkan ke Draft?",
            imageUrl: "/images/alert/alert-draft.svg",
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
            }
        });
    };

    return (
        <>
            <button
                type="button"
                className={`btn btn-secondary-pumk fs-8 ${addClass}`}
                onClick={handleSubmit}
                style={{
                    borderRadius: "8px",
                    minWidth: "120px",
                    minHeight: "40px",
                }}
                disabled={disabled}
            >
                Draft
            </button>
            {error && (
                <div className="error-message" style={{ color: "red" }}>
                    {error}
                </div>
            )}
        </>
    );
};
