import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { Inertia } from "@inertiajs/inertia";
import Axios from "axios";
import { isNull } from "lodash";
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
    disabled?: boolean;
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
    disabled = false,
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
                    .replace(/pumk/gi, "PUMK")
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
                    .replace(/pumk/gi, "PUMK")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            } else if (typeof fieldValue === "string" && !fieldValue.trim()) {
                errorMessage = `"${field
                    .replace(/pumk/gi, "PUMK")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }

            if (
                field == "total_bayar_ke_SMI" &&
                (fieldValue == "" || fieldValue == "0")
            ) {
                errorMessage = `"${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }

            if (
                field == "persentase_jasa_admin_porsi_BUMN" &&
                (fieldValue == "" || fieldValue == "0" || isNull(fieldValue))
            ) {
                errorMessage = `"Persentase Jasa Admin PT SMI" dibutuhkan.`;
            }

            if (
                field == "persentase_jasa_admin_porsi_BAV_PMVD" &&
                (fieldValue == "" || fieldValue == "0" || isNull(fieldValue))
            ) {
                errorMessage = `"Persentase Jasa Admin Penyalur" dibutuhkan.`;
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

    const validateDetail = () => {
        const usedYears = [];

        if (data.generate) {
            return `Table Detail Angsuran harus diisi terlebih dahulu!`;
        }

        for (const [index, details] of Object.entries(data.detail)) {
            // Check Tahun penyaluran
            if (!details["angsuran_ke"]) {
                return `Angsuran ke Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }

            if (details["bulan"] === "") {
                return `Bulan  Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }

            if (details["pokok"] === "") {
                return `Pokok Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }

            if (details["bunga"] === "") {
                return `Bunga Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }

            if (details["nilai_angsuran_per_bulan"] === "") {
                return `Angsuran Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }

            if (details["jasa_admin_porsi_BUMN"] === "") {
                return `Jasa Admin Porsi BUMN Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }

            if (details["jasa_admin_porsi_BAV_PMVD"] === "") {
                return `Jasa Admin Porsi BAV/PMVD Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }

            if (details["total_bayar_ke_SMI"] === "") {
                return `Nilai Bayar ke SMI Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }

            if (details["sisa_pokok"] === "") {
                return `Sisa Pokok Row ${
                    parseFloat(index) + 1
                } on Table Detail Angsuran dibutuhkan.`;
            }
        }
    };

    const validateTotalBayar = (data) => {
        // Parse the total_bayar_ke_SMI from the form and convert to a number
        const formTotalBayar = parseFloat(data.form.total_bayar_ke_SMI) || 0;

        // Sum up the total_bayar_ke_SMI values from the detail array
        const detailTotalBayar = data.detail.reduce((sum, detail) => {
            const totalBayar = parseFloat(detail.total_bayar_ke_SMI) || 0;
            return sum + totalBayar;
        }, 0);

        // Check if the totals match
        if (formTotalBayar === detailTotalBayar) {
            return { isValid: true };
        } else {
            return { isValid: false };
        }
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const isTotalBayarValid = validateTotalBayar(data);

        const isValid = validateData();

        const validationTables = validateDetail();

        // Validate the form data
        if (!isTotalBayarValid) {
            // If validation fails, show SweetAlert and stop submission
            Swal.fire({
                title: "Data tidak valid!",
                imageUrl: "/images/alert/alert-delete.svg",
                imageWidth: 195,
                imageHeight: 195,
                text: "Nilai Pembayaran ke SMI pada form tidak sama dengan jumlah Nilai Pembayaran ke SMI pada tabel Detail Angsuran.",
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
            return; // Stop the form submission process
        }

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
                // disabled={disabled}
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
