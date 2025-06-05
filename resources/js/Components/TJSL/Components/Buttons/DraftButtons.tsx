import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import Swal from "sweetalert2";
import Axios from "axios";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";

interface DraftButtonProps {
    addClass?: string;
    url: string; // URL to navigate to
    data?: Record<string, any>; // Data to send to the link
    requiredFields?: string[];
    setFieldError?: (field: string, message: string) => void; // Optional error handler
    disabled?: boolean;
}

export const DraftButton: React.FC<DraftButtonProps> = ({
    addClass = "",
    url,
    data,
    requiredFields = [],
    setFieldError = () => {}, // Default to a no-op function if not provided
    disabled = false,
}) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateData = () => {
        let errorFound = false;

        // Clear previous errors if setFieldError is provided
        if (setFieldError && data && data.form) {
            Object.keys(data.form).forEach((field) =>
                setFieldError(field, null),
            ); // Clear all errors
        }

        for (const field of requiredFields) {
            const fieldValue = data["form"][field];

            let errorMessage = null;

            // Check for required field validation
            if (fieldValue == null || fieldValue === "") {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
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
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            } else if (typeof fieldValue === "string" && !fieldValue.trim()) {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            } else if (Array.isArray(fieldValue) && fieldValue.length === 0) {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            } else if (
                typeof fieldValue === "object" &&
                fieldValue.length === 0
            ) {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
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

    const validateNomorMemoUnique = async (): Promise<boolean> => {
        // Assume you have an API endpoint to check uniqueness, e.g., /api/check-nomor-memo
        // and nomor_memo is in data.form.nomor_memo
        const nomorMemo = data.form?.nomor_memo;
        const idMemo = data.form?.id;

        if (!nomorMemo) return true; // Skip if not present

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.MemoPayungCheckNomorMemo}`,
                { nomor_memo: nomorMemo, id: idMemo },
            );

            const result = await response.data.unique;
            // Assume result.exists is true if nomor_memo already exists
            return result;
        } catch (error) {
            setFieldError("nomor_memo", "Gagal memeriksa Nomor Memo.");
            return false;
        }
    };

    const validateTanggalMemo = (): boolean => {
        const tanggalMemo = data.form?.tanggal_memo;
        const tahunMemo = data.form?.tahun_memo_payung;

        if (!tanggalMemo || !tahunMemo) return true; // Skip if not present

        // Extract year from tanggal_memo (assume format YYYY-MM-DD)
        const tanggalMemoYear = new Date(tanggalMemo).getFullYear();
        const tahunMemoInt = parseInt(tahunMemo, 10);

        if (tanggalMemoYear < tahunMemoInt) {
            setFieldError(
                "tanggal_memo",
                "Tanggal Memo tidak boleh kurang dari Tahun Memo Payung.",
            );
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        // Validate the form data
        const isValid = validateData();

        if (!isValid) {
            return; // Stop if validation fails
        } else {
            const [isNomorMemoValid, isTanggalMemoValid] = await Promise.all([
                validateNomorMemoUnique(),
                Promise.resolve(validateTanggalMemo()),
            ]);

            if (!isNomorMemoValid) {
                setFieldError("nomor_memo", "Nomor Memo ini sudah terdaftar.");
                return;
            }

            if (!isTanggalMemoValid) {
                // Error already set in validateTanggalMemo
                return;
            }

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
                    confirmButton: "border-radius-tjsl fs-8",
                    cancelButton: "border-radius-tjsl fs-8",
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
            className={`fs-8 ${addClass}`}
            onClick={handleSubmit}
            disabled={disabled || isSubmitting}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
                opacity: disabled ? 0.5 : 1,
                cursor: disabled ? "not-allowed" : "pointer",
                border: disabled
                    ? "1px solid var(--grey-text)"
                    : "0.5px solid black",
                backgroundColor: disabled ? "#F0F0F4" : "var(--secondary-tjsl)",
                color: disabled ? "var(--grey-text)" : "var(--blue-navtabs)",
                fontWeight: "bold",
            }}
        >
            Draft
        </button>
    );
};
