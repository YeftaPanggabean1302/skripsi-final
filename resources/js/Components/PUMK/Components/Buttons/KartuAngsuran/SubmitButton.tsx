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

    const validateDetail = () => {
        const usedYears = [];

        for (const [index, details] of Object.entries(data.detail)) {
            // Check if theres duplicated years selected
            // if (!usedYears.includes(details["angsuran_ke"])) {
            //     usedYears.push(details["angsuran_ke"]);
            // } else {
            //     return `Tahun Penyaluran is duplicated!`;
            // }

            // Check Tahun penyaluran
            if (!details["angsuran_ke"]) {
                return `Angsuran ke Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            // Check Tahun penyaluran
            // if (!details["jumlahAnggaran"] || details["jumlahAnggaran"] == 0) {
            //     return `Field Jumlah Anggaran Row ${
            //         parseFloat(index) + 1
            //     } is required.`;
            // }

            if (details["bulan"].length === 0) {
                return `Bulan  Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["pokok"].length === 0) {
                return `Pokok Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["bunga"].length === 0) {
                return `Bunga Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["nilai_angsuran_per_bulan"].length === 0) {
                return `Angsuran Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["jasa_admin_porsi_BUMN"].length === 0) {
                return `Jasa Admin Porsi BUMN Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["jasa_admin_porsi_BAV_PMVD"].length === 0) {
                return `Jasa Admin Porsi BAV/PMVD Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["total_bayar_ke_SMI"].length === 0) {
                return `Nilai Bayar ke SMI Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["sisa_pokok"].length === 0) {
                return `Sisa Pokok Row ${
                    parseFloat(index) + 1
                } is required.`;
            }
        }
    };

    const validateTables = () => {
        const usedYears = [];

        for (const [index, details] of Object.entries(data.detail)) {
            // Check if theres duplicated years selected
            // if (!usedYears.includes(details["angsuran_ke"])) {
            //     usedYears.push(details["angsuran_ke"]);
            // } else {
            //     return `Tahun Penyaluran is duplicated!`;
            // }

            // Check Tahun penyaluran
            if (!details["angsuran_ke"]) {
                return `Angsuran ke Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            // Check Tahun penyaluran
            // if (!details["jumlahAnggaran"] || details["jumlahAnggaran"] == 0) {
            //     return `Field Jumlah Anggaran Row ${
            //         parseFloat(index) + 1
            //     } is required.`;
            // }

            if (details["bulan"].length === 0) {
                return `Bulan  Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["pokok"].length === 0) {
                return `Pokok Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["bunga"].length === 0) {
                return `Bunga Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["nilai_angsuran_per_bulan"].length === 0) {
                return `Angsuran Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["jasa_admin_porsi_BUMN"].length === 0) {
                return `Jasa Admin Porsi BUMN Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["jasa_admin_porsi_BAV_PMVD"].length === 0) {
                return `Jasa Admin Porsi BAV/PMVD Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["total_bayar_ke_SMI"].length === 0) {
                return `Nilai Bayar ke SMI Row ${
                    parseFloat(index) + 1
                } is required.`;
            }

            if (details["sisa_pokok"].length === 0) {
                return `Sisa Pokok Row ${
                    parseFloat(index) + 1
                } is required.`;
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

        if (!isValid) {
            // If validation fails, show SweetAlert and stop submission
            Swal.fire({
                title: "Required field!",
                text: "Please fill in all required fields.",
                icon: "error",
                confirmButtonText: "OK",
            });
            return; // Stop the form submission process
        }

        const validationTables = validateDetail();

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

        if (mode === "create") {
            // Validate uniqueness before creating
            const isUnique = await validateUniq();
            if (!isUnique) {
                Swal.fire({
                    title: "Duplicate Found!",
                    text: "The value already exists, please check.",
                    icon: "error",
                    showConfirmButton: false, // Remove the confirmation button
                    allowOutsideClick: false, // Disable closing by clicking outside
                    allowEscapeKey: false, // Disable closing with the ESC key
                    timer: 2000, // 2 second timer
                    timerProgressBar: true, // Show the progress bar
                });
                return; // Stop submission if validation fails
            }
        }

        setError(null); // Clear previous errors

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
