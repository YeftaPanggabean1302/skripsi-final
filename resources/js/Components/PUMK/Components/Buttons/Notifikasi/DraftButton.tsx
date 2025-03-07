import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import Swal from "sweetalert2";
import { Ucfirst } from "@/Utils/StringUtils";

interface DraftButtonProps {
    addClass?: string;
    url: string; // URL to navigate to
    data?: Record<string, any>; // Data to send to the link
    requiredFields?: string[];
}

export const DraftButton: React.FC<DraftButtonProps> = ({
    addClass = "",
    url,
    data,
    requiredFields = [],
}) => {
    const [error, setError] = useState<string | null>(null);

    const validateData = (): string | null => {
        // If no required fields were specified, validation passes
        if (!requiredFields || requiredFields.length === 0) {
            return null;
        }

        // Check if data exists
        if (!data || !data.form || !data.form.form) {
            return "Form data is missing";
        }

        const formData = data.form.form;
        const missingFields: string[] = [];

        for (const field of requiredFields) {
            console.log(field, requiredFields);

            // Handle nested field paths (e.g., "email.modul")
            if (field.includes(".")) {
                const [section, subField] = field.split(".");

                // Check if section exists in form
                if (!formData[section] || formData[section].length === 0) {
                    missingFields.push(field);
                    continue;
                }

                // Check if the subField has a value in the first item of the section array
                const value = formData[section][0][subField];
                if (!value || (Array.isArray(value) && value.length === 0)) {
                    missingFields.push(field);
                }
            } else {
                // Handle top-level fields (e.g., "media")
                const value = formData[field];
                if (!value || (Array.isArray(value) && value.length === 0)) {
                    missingFields.push(field);
                }
            }
        }

        if (missingFields.length > 0) {
            return `Field ${Ucfirst(
                missingFields.map((field) => field.split(".").pop()).join(", "),
            )} harus di isi!`;
        }

        return null;
    };

    const handleClick = () => {
        const validationError = validateData();
        setError(null); // Clear previous errors

        if (validationError) {
            // Show SweetAlert for validation error
            Swal.fire({
                title: "Field yang dibutuhkan!",
                imageUrl: "/images/alert/alert-delete.svg",
                imageWidth: 195,
                imageHeight: 195,
                text: validationError,
                confirmButtonColor: "#0096F2",
                showConfirmButton: true, // Remove the confirmation button
                allowOutsideClick: false, // Disable closing by clicking outside
                allowEscapeKey: false, // Disable closing with the ESC key
                confirmButtonText: "Kembali",
                customClass: {
                    confirmButton: "border-radius-pumk fs-8",
                    title: "fw-bolder fs-5",
                },
            });
            return; // Stop if validation fails
        } else {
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
                    // Use Inertia to send data as a POST request
                    Inertia.post(url, data);
                }
            });
        }
    };

    return (
        <button
            type="button"
            className={`btn btn-secondary-pumk fs-8 ${addClass}`}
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
