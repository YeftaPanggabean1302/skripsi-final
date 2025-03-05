import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import Swal from "sweetalert2";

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
    const validateData = () => {
        for (const field of requiredFields) {
            if (data["form"][field] == null) {
                return `Field "${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            } else {
                if (data["form"][field] instanceof FileList) {
                    // FileList contains files (check if the file list is empty)
                    if (data["form"][field].length === 0) {
                        return `Field "${field
                            .replace(/pks/gi, "PKS")
                            .replace(/fpkk/gi, "FPKK")
                            .replace(
                                /_./g,
                                (match) => " " + match.charAt(1).toUpperCase(),
                            )
                            .replace(/^./, (match) =>
                                match.toUpperCase(),
                            )}" dibutuhkan.`;
                    }
                } else if (typeof data["form"][field] === "string") {
                    // Handle text fields (strings)
                    const trimmedField = data["form"][field].trim();

                    // Check if the text input is empty or just whitespace
                    if (!trimmedField || trimmedField == "") {
                        return `Field "${field
                            .replace(/pks/gi, "PKS")
                            .replace(/fpkk/gi, "FPKK")
                            .replace(
                                /tahun_penyaluran/gi,
                                "tahun_penyaluran_PUMK",
                            )
                            .replace(/nama_lembaga/gi, "nama_lembaga_penyalur")
                            .replace(
                                /_./g,
                                (match) => " " + match.charAt(1).toUpperCase(),
                            )
                            .replace(/^./, (match) =>
                                match.toUpperCase(),
                            )}" dibutuhkan.`;
                    }
                }
            }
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
