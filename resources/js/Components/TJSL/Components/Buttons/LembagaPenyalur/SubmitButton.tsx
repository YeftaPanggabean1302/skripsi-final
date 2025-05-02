import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { Inertia } from "@inertiajs/inertia";
import Axios from "axios";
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
    mode?: string;
}

export const SubmitButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
    redirectUrl = "/",
    setFieldError = () => {},
    mode = "create",
}: SubmitButtonProps) => {
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [uniq, setUniq] = useState(true);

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
                    )}" dibutuhkan.`;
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
                    )}" dibutuhkan.`;
            } else if (typeof fieldValue === "string" && !fieldValue.trim()) {
                errorMessage = `"${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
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
                return `Field Tahun Penyalur Baris ${
                    parseFloat(index) + 1
                } dibutuhkan.`;
            }

            // Check Tahun penyaluran
            if (!details["jumlahAnggaran"] || details["jumlahAnggaran"] == 0) {
                return `Field Jumlah Anggaran Baris ${
                    parseFloat(index) + 1
                } dibutuhkan.`;
            }

            if (details["provinsiPenyaluran"].length === 0) {
                return `Field Provinsi Baris ${
                    parseFloat(index) + 1
                } dibutuhkan.`;
            }

            if (details["wilayahPenyaluran"].length === 0) {
                return `Field Provinsi Baris ${
                    parseFloat(index) + 1
                } dibutuhkan.`;
            }
        }
    };

    // Asynchronous check for unique values
    const validateUniq = async (): Promise<boolean> => {
        try {
            const response = await Axios.post(
                EndPointRoutePumk.LembagaPenyalurUniq,
                { npwp: data["form"]["npwp"], nib: data["form"]["nib"] },
            );

            if (response.data.exist) {
                setUniq(false);
                return false;
            }

            return true;
        } catch (error) {
            setError("There was an error with the unique validation check.");
            return false;
        }
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        // Validate the form data
        const isValid = validateData();

        const validationTables = validateTables();

        if (validationTables) {
            // Show SweetAlert for validation error
            Swal.fire({
                title: "Field yang dibutuhkan!",
                imageUrl: "/images/alert/alert-delete.svg",
                imageWidth: 195,
                imageHeight: 195,
                text: validationTables,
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

        if (!isValid) {
            return; // Stop the form submission process
        }

        if (mode === "create") {
            // Validate uniqueness before creating
            const isUnique = await validateUniq();
            if (!isUnique) {
                Swal.fire({
                    title: "Ditemukan data duplikat!",
                    imageUrl: "/images/alert/alert-delete.svg",
                    imageWidth: 195,
                    imageHeight: 195,
                    text: "Data sudah ada, mohon cek kembali.",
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
                return; // Stop submission if validation fails
            }
        }

        setError(null); // Clear previous errors

        Swal.fire({
            title: "Apakah Anda Yakin Untuk Menyimpan Data Ini?",
            imageUrl: "/images/alert/alert-simpan.svg", // Replace with your image URL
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
                e.preventDefault();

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
                className={`btn btn-primary-pumk fs-8 ${addClass}`}
                onClick={handleSubmit}
                disabled={isSubmitting}
                style={{
                    borderRadius: "8px",
                    minWidth: "120px",
                    minHeight: "40px",
                }}
            >
                Simpan
            </button>
            {error && (
                <div className="error-message" style={{ color: "red" }}>
                    {error}
                </div>
            )}
        </>
    );
};
