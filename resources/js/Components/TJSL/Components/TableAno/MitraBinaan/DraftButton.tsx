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
}

export const DraftButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
    redirectUrl = "/",
}: DraftButtonProps) => {
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    // console.log(data);
    const validateData = () => {
        for (const field of requiredFields) {
            // console.log(field);
            // Handle text fields (strings)
            const trimmedField = data["form"][field]?.trim();

            // Check if the text input is empty or just whitespace
            if (!trimmedField) {
                return `Field "${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }
        }

        return null;
    };

    const validateTables = () => {
        for (const [index, details] of Object.entries(data.detail)) {
            // Check Tahun penyaluran
            // if (!details["tahunPenyaluran"]) {
            //     return `Field Tahun Penyalur Row ${
            //         parseFloat(index) + 1
            //     } dibutuhkan.`;
            // }
            // Check Tahun penyaluran
            // if (!details["jumlahAnggaran"] || details["jumlahAnggaran"] == 0) {
            //     return `Field Jumlah Anggaran Row ${
            //         parseFloat(index) + 1
            //     } dibutuhkan.`;
            // }
            // if (details["provinsiPenyaluran"].length === 0) {
            //     return `Field Provinsi Row ${
            //         parseFloat(index) + 1
            //     } dibutuhkan.`;
            // }
            // if (details["wilayahPenyaluran"].length === 0) {
            //     return `Field Provinsi Row ${
            //         parseFloat(index) + 1
            //     } dibutuhkan.`;
            // }
        }
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        // Validate the form data
        const validationError = validateData();

        const validationTables = validateTables();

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
        }

        // if (validationTables) {
        //     // Show SweetAlert for validation error
        //     Swal.fire({
        //         title: "Required field!",
        //         text: validationTables,
        //         icon: "error",
        //         showConfirmButton: false, // Remove the confirmation button
        //         allowOutsideClick: false, // Disable closing by clicking outside
        //         allowEscapeKey: false, // Disable closing with the ESC key
        //         timer: 2000, // 2 second timer
        //         timerProgressBar: true, // Show the progress bar
        //     });
        //     return; // Stop if validation fails
        // }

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
            >
                Draft
            </button>
            {error && (
                <div className="error-message fs-10" style={{ color: "red" }}>
                    {error}
                </div>
            )}
        </>
    );
};
