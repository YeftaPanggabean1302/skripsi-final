import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { Inertia } from "@inertiajs/inertia";
import Axios from "axios";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { object } from "yup";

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

    const validateData = () => {
        let errorFound = false;
        const missingFields: string[] = [];

        // Clear previous errors if setFieldError is provided
        if (setFieldError) {
            requiredFields.forEach((field) => setFieldError(field, null)); // Clear previous errors
        }

        for (const field of requiredFields) {
            const fieldValue = data["form"][field];

            let errorMessage = null;

            // Check for required field validation
            if (fieldValue == null || fieldValue === "") {
                errorMessage = `"${field}" dibutuhkan.`;
            }
            // Handle FileList
            else if (
                fieldValue instanceof FileList &&
                fieldValue.length === 0
            ) {
                errorMessage = `"${field}" dibutuhkan.`;
            }
            // Handle string
            else if (typeof fieldValue === "string" && !fieldValue.trim()) {
                errorMessage = `"${field}" dibutuhkan.`;
            }
            // Handle array
            else if (Array.isArray(fieldValue) && fieldValue.length === 0) {
                errorMessage = `"${field}" dibutuhkan.`;
            }
            // Handle object with value property (e.g. { id: 0, value: "" })
            else if (
                typeof fieldValue === "object" &&
                fieldValue !== null &&
                !Array.isArray(fieldValue) &&
                "value" in fieldValue &&
                (fieldValue.value === "" || fieldValue.value == null)
            ) {
                errorMessage = `"${field}" dibutuhkan.`;
            }

            // If there's an error, trigger setFieldError to display it in InputForm (if setFieldError is provided)
            if (errorMessage) {
                errorFound = true;
                missingFields.push(
                    field
                        .replace(/_/g, " ")
                        .replace(/\b\w/g, (c) => c.toUpperCase()),
                );
                if (setFieldError) {
                    setFieldError(field, errorMessage);
                }
            }
        }

        return { isValid: !errorFound, missingFields };
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        // Validate the form data

        const { isValid, missingFields } = validateData();

        if (!isValid) {
            Swal.fire({
                title: "Harap lengkapi semua bidang yang diperlukan",
                html: `<div class="text-start fs-10">Bidang berikut masih kosong:<br/><ul>${missingFields.map((f) => `<li>${f}</li>`).join("")}</ul></div>`,
                icon: "error",
                confirmButtonColor: "#0096F2",
                confirmButtonText: "OK",
            });
            return; // Stop the form submission process
        } else {
            Swal.fire({
                title: "Apakah Anda Yakin Untuk Menyimpan Data Ini?",
                imageUrl: "/images/alert/alert-simpan.svg",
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
                    confirmButton: "border-radius-tjsl fs-8",
                    cancelButton: "border-radius-tjsl fs-8",
                    title: "fw-bolder fs-5",
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    e.preventDefault();
                    setIsSubmitting(true);
                    Inertia.post(url, data, {
                        onSuccess: (response) => {
                            if (onSuccess) {
                                onSuccess(response);
                            }
                        },
                    });
                }
            });
        }
    };

    return (
        <button
            type="button"
            className={`btn btn-primary-tjsl fs-8 ${addClass}`}
            onClick={handleSubmit}
            // disabled={isSubmitting}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
            }}
        >
            Simpan
        </button>
    );
};
