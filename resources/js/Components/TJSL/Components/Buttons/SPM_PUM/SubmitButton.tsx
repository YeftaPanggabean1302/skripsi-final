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
    setFieldError?: (field: string, message: string) => void; // Optional error handler
    disabled?: boolean; // <-- add this line
    onTableDetailError?: (msg: string | null) => void; // New prop
}

export const SubmitButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
    redirectUrl = "/",
    setFieldError = () => {}, // Default to a no-op function if not provided
    disabled = false, // <-- add this line
    onTableDetailError = () => {},
}: SubmitButtonProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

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
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
                    .replace(/npwp/gi, "NPWP")
                    .replace(/nib/gi, "NIB")
                    .replace(/pic/gi, "PIC")
                    .replace(/kota_kabupaten/gi, "Kota/Kabupaten")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }
            // Handle FileList
            else if (
                fieldValue instanceof FileList &&
                fieldValue.length === 0
            ) {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
                    .replace(/npwp/gi, "NPWP")
                    .replace(/nib/gi, "NIB")
                    .replace(/pic/gi, "PIC")
                    .replace(/kota_kabupaten/gi, "Kota/Kabupaten")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }
            // Handle string
            else if (typeof fieldValue === "string" && !fieldValue.trim()) {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
                    .replace(/npwp/gi, "NPWP")
                    .replace(/nib/gi, "NIB")
                    .replace(/pic/gi, "PIC")
                    .replace(/kota_kabupaten/gi, "Kota/Kabupaten")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }
            // Handle array
            else if (Array.isArray(fieldValue) && fieldValue.length === 0) {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
                    .replace(/npwp/gi, "NPWP")
                    .replace(/nib/gi, "NIB")
                    .replace(/pic/gi, "PIC")
                    .replace(/kota_kabupaten/gi, "Kota/Kabupaten")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            } else if (
                typeof fieldValue === "object" &&
                fieldValue !== null &&
                !Array.isArray(fieldValue) &&
                "value" in fieldValue &&
                (fieldValue.value === "" || fieldValue.value == null)
            ) {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/tjsl/gi, "TJSL")
                    .replace(/smi/gi, "SMI")
                    .replace(/npwp/gi, "NPWP")
                    .replace(/nib/gi, "NIB")
                    .replace(/pic/gi, "PIC")
                    .replace(/kota_kabupaten/gi, "Kota/Kabupaten")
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

    const validateTableDetail = () => {
        const terminData = data.terminData || [];

        if (!Array.isArray(terminData) || terminData.length === 0) {
            onTableDetailError(null);
            return true;
        }

        const adaKwitansi = terminData.some((row) => !!row.kwitansi);
        if (!adaKwitansi) {
            onTableDetailError('"Kwitansi" dibutuhkan');
            return false;
        }

        for (let i = 0; i < terminData.length; i++) {
            const row = terminData[i];
            if (
                !row.tanggal_termin ||
                row.tanggal_termin === "" ||
                !row.nominal ||
                row.nominal === "" ||
                isNaN(Number(row.nominal)) ||
                Number(row.nominal) <= 0
            )
                if (!row.kwitansi) {
                    onTableDetailError(
                        `File Kwitansi pada termin nomor ${row.id} wajib di-upload.`,
                    );
                    return false;
                }
        }

        let foundEmpty = false;
        for (let i = 0; i < terminData.length; i++) {
            if (!terminData[i].kwitansi) {
                foundEmpty = true;
            } else if (foundEmpty) {
                onTableDetailError(
                    `Upload Kwitansi harus berurutan sesuai nomor termin.`,
                );
                return false;
            }
        }

        onTableDetailError(null);
        return true;
    };
    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const isValid = validateData();
        const isTableValid = validateTableDetail();

        if (!isValid || !isTableValid) {
            return;
        }

        const terminData = data.terminData || [];
        const totalTermin = terminData.length;
        const jumlahKwitansi = terminData.filter(
            (row) => !!row.kwitansi,
        ).length;
        const isComplete = jumlahKwitansi === totalTermin;

        const confirmText = isComplete
            ? "Apakah Anda Yakin Untuk Menyimpan Data Ini?"
            : "Anda belum masukan semua data termin. Apakah Anda Yakin Untuk Menyimpan Data Ini?";

        Swal.fire({
            title: confirmText,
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
    };

    return (
        <button
            type="button"
            className={`btn btn-primary-tjsl fs-8 ${addClass}`}
            onClick={handleSubmit}
            disabled={disabled}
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
