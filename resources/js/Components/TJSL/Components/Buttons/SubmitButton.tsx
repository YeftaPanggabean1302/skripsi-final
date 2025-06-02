import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { Inertia } from "@inertiajs/inertia";
import Axios from "axios";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { object } from "yup";

interface SubmitButtonProps {
    addClass?: string;
    data: Record<string, any>;
    url: string;
    onSuccess?: (response: any) => void;
    requiredFields?: string[]; // New prop for required fields
    redirectUrl?: string;
    setFieldError?: (field: string, message: string) => void; // Optional error handler
    disabled?: boolean; // <-- add this line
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
            }
            // Handle object with value property (e.g. { id: 0, value: "" })
            else if (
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

            console.log(errorMessage);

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

    // Add: Validate NPWP unique
    const validateNpwpUnique = async (): Promise<boolean> => {
        const npwp = data.form?.npwp_lembaga_penerima_bantuan;
        const id = data.form?.id;
        console.log("Validating NPWP:", npwp, "ID:", id);

        if (!npwp) return true;
        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.LembagaPenerimaCheckNpwp}`,
                { npwp, id },
            );
            const result = await response.data.unique;
            return result;
        } catch (error) {
            setFieldError(
                "npwp_lembaga_penerima_bantuan",
                "Gagal memeriksa NPWP.",
            );
            return false;
        }
    };

    // Add: Validate NIB unique
    const validateNibUnique = async (): Promise<boolean> => {
        const nib = data.form?.nib_lembaga_penerima_bantuan;
        const id = data.form?.id;
        console.log("Validating NPWP:", nib, "ID:", id);

        if (!nib) return true;
        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.LembagaPenerimaCheckNib}`,
                { nib, id },
            );
            const result = await response.data.unique;
            return result;
        } catch (error) {
            setFieldError(
                "nib_lembaga_penerima_bantuan",
                "Gagal memeriksa NIB.",
            );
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
            return; // Stop the form submission process
        } else {
            // Run all uniqueness and tanggal checks in parallel
            const [
                isNomorMemoValid,
                isTanggalMemoValid,
                isNpwpValid,
                isNibValid,
            ] = await Promise.all([
                validateNomorMemoUnique(),
                Promise.resolve(validateTanggalMemo()),
                validateNpwpUnique(),
                validateNibUnique(),
            ]);

            let hasError = false;

            if (!isNomorMemoValid) {
                setFieldError("nomor_memo", "Nomor Memo ini sudah terdaftar.");
                hasError = true;
            }

            if (!isTanggalMemoValid) {
                // Error already set in validateTanggalMemo
                hasError = true;
            }

            if (!isNpwpValid) {
                setFieldError(
                    "npwp_lembaga_penerima_bantuan",
                    "NPWP ini sudah terdaftar.",
                );
                hasError = true;
            }

            if (!isNibValid) {
                setFieldError(
                    "nib_lembaga_penerima_bantuan",
                    "NIB ini sudah terdaftar.",
                );
                hasError = true;
            }

            if (hasError) {
                return;
            }

            Swal.fire({
                title: "Apakah Anda Yakin Untuk Menyimpan Data Ini?",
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
        }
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
