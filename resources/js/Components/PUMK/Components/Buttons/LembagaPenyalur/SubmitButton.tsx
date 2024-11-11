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

    const validateData = () => {
        for (const field of requiredFields) {
            if (data["form"][field] == null) {
                return `Field "${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" is required.`;
            } else {
                if (data["form"][field] instanceof FileList) {
                    // FileList contains files (check if the file list is empty)
                    if (data["form"][field].length === 0) {
                        return `Field "${field
                            .replace(
                                /_./g,
                                (match) => " " + match.charAt(1).toUpperCase(),
                            )
                            .replace(/^./, (match) =>
                                match.toUpperCase(),
                            )}" is required.`;
                    }
                } else if (typeof data["form"][field] === "string") {
                    // Handle text fields (strings)
                    const trimmedField = data["form"][field].trim();

                    // Check if the text input is empty or just whitespace
                    if (!trimmedField) {
                        return `Field "${field
                            .replace(
                                /_./g,
                                (match) => " " + match.charAt(1).toUpperCase(),
                            )
                            .replace(/^./, (match) =>
                                match.toUpperCase(),
                            )}" is required.`;
                    }
                }
            }
        }

        return null;
    };

    const validateTables = () => {
        const usedYears = [];

        for (const [index, details] of Object.entries(data.detail)) {
            // Check if theres duplicated years selected
            if (!usedYears.includes(details["tahunPenyaluran"])) {
                usedYears.push(details["tahunPenyaluran"]);
            } else {
                return `Tahun Penyaluran is duplicated!`;
            }

            // Check Tahun penyaluran
            if (!details["tahunPenyaluran"]) {
                return `Field Tahun Penyalur Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            // Check Tahun penyaluran
            if (!details["jumlahAnggaran"] || details["jumlahAnggaran"] == 0) {
                return `Field Jumlah Anggaran Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["provinsiPenyaluran"].length === 0) {
                return `Field Provinsi Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["wilayahPenyaluran"].length === 0) {
                return `Field Provinsi Row ${
                    parseFloat(index) + 1
                } is required.`;
            }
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
                title: "Required field!",
                text: validationError,
                icon: "error",
                showConfirmButton: false, // Remove the confirmation button
                allowOutsideClick: false, // Disable closing by clicking outside
                allowEscapeKey: false, // Disable closing with the ESC key
                timer: 2000, // 2 second timer
                timerProgressBar: true, // Show the progress bar
            });
            return; // Stop if validation fails
        }

        if (validationTables) {
            // Show SweetAlert for validation error
            Swal.fire({
                title: "Required field!",
                text: validationTables,
                icon: "error",
                showConfirmButton: false, // Remove the confirmation button
                allowOutsideClick: false, // Disable closing by clicking outside
                allowEscapeKey: false, // Disable closing with the ESC key
                timer: 2000, // 2 second timer
                timerProgressBar: true, // Show the progress bar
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
