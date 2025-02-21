import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { toCurrency } from "@/Utils/utils";
import { stringToFloat } from "@/Utils/utilsPumk";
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
    const [totalAnggaran, setTotalAnggaran] = useState(0);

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

    const validateTables = () => {
        let totalAnggaranSum = 0;
        const currentJumlahAnggaran = stringToFloat(
            data.form.jumlah_anggaran_pumk,
        );

        for (const [index, details] of Object.entries(data.detail)) {
            // Check Tahun penyaluran
            if (!details["nama_mitra_binaan"]) {
                return `Field Nama Mitra Binaan Row ${
                    parseFloat(index) + 1
                } is required.`;
            }
            if (!details["nik"]) {
                return `Field NIK Row ${parseFloat(index) + 1} is required.`;
            }
            if (!details["alamat"]) {
                return `Field Alamat Row ${parseFloat(index) + 1} is required.`;
            }
            if (!details["nomor_telepon"]) {
                return `Field Nomor Telepon Row ${
                    parseFloat(index) + 1
                } is required.`;
            }
            if (!details["jenis_usaha"]) {
                return `Field Jenis Usaha Row ${
                    parseFloat(index) + 1
                } is required.`;
            }
            if (!details["sektor_penyaluran"]) {
                return `Field Sektor Penyaluran Row ${
                    parseFloat(index) + 1
                } is required.`;
            }
            if (
                !details["jumlah_pembiayaan"] ||
                details["jumlah_pembiayaan"] == 0
            ) {
                return `Field Jumlah Pembiayaan Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            // Add jumlah pembiayaan for next improvement
            totalAnggaranSum += stringToFloat(details["jumlah_pembiayaan"]);
        }

        const isSameAmount = currentJumlahAnggaran - totalAnggaranSum;

        if (isSameAmount !== 0) {
            // If negatif number
            if (isSameAmount < 0) {
                return `Total Pembiayaan Melebihi Jumlah Anggaran PUMK, Lebih : ${toCurrency(
                    isSameAmount.toString().replace(/[-]/g, ""),
                )}`;
            }

            // if positive number
            if (isSameAmount > 0) {
                return `Total Pembiayaan Kurang dari Jumlah Anggaran PUMK, Kurang : ${toCurrency(
                    isSameAmount,
                )}`;
            }
        }
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        // Validate the form data
        const isValid = validateData();

        if (!isValid) {
            // If validation fails, show SweetAlert and stop submission
            // Swal.fire({
            //     title: "Required field!",
            //     text: "Please fill in all required fields.",
            //     icon: "error",
            //     confirmButtonText: "OK",
            // });
            return; // Stop the form submission process
        }

        const validationTables = validateTables();
        console.log(validationTables);

        if (validationTables) {
            // Show SweetAlert for validation error
            if (validationTables.toLowerCase().includes("jumlah anggaran")) {
                Swal.fire({
                    title: validationTables,
                    imageUrl: "/images/alert/alert-delete.svg",
                    imageWidth: 195,
                    imageHeight: 195,
                    confirmButtonColor: "#0096F2",
                    showConfirmButton: true, // Remove the confirmation button
                    allowOutsideClick: false, // Disable closing by clicking outside
                    allowEscapeKey: false, // Disable closing with the ESC key
                    confirmButtonText: "Kembali",
                    customClass: {
                        confirmButton: "border-radius-pumk fs-8",
                        title: "fw-bolder fs-6",
                    },
                });
            } else {
                Swal.fire({
                    title: "Required field!",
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
            }
            return; // Stop if validation fails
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
