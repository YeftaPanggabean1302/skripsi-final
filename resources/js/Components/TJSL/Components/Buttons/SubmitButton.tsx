import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { Inertia } from "@inertiajs/inertia";
import Axios from "axios";
import React, { useState } from "react";
import Swal from "sweetalert2";

interface SubmitButtonProps {
    addClass?: string;
    data: Record<string, any>;
    url: string;
    onSuccess?: (response: any) => void;
    requiredFields?: string[];
    redirectUrl?: string;
    setFieldError?: (field: string, message: string) => void;
    disabled?: boolean;
    beforeSubmit?: () => boolean | Promise<boolean>;
    method?: "post" | "put" | "delete"; // <-- added
}

export const SubmitButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [],
    redirectUrl = "/",
    setFieldError = () => {},
    disabled = false,
    beforeSubmit,
    method = "post", // <-- added
}: SubmitButtonProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateData = () => {
        let errorFound = false;

        if (setFieldError) {
            requiredFields.forEach((field) => setFieldError(field, null));
        }

        for (const field of requiredFields) {
            const fieldValue = data["form"][field];
            let errorMessage = null;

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
            } else if (Array.isArray(fieldValue) && fieldValue.length === 0) {
                errorMessage = `"${field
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
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }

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
        const nomorMemo = data.form?.nomor_memo;
        const idMemo = data.form?.id;
        if (!nomorMemo) return true;

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.MemoPayungCheckNomorMemo}`,
                { nomor_memo: nomorMemo, id: idMemo },
            );

            return await response.data.unique;
        } catch (error) {
            setFieldError("nomor_memo", "Gagal memeriksa Nomor Memo.");
            return false;
        }
    };

    const validateNpwpUnique = async (): Promise<boolean> => {
        const npwp = data.form?.npwp_lembaga_penerima_bantuan;
        const id = data.form?.id;
        if (!npwp) return true;

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.LembagaPenerimaCheckNpwp}`,
                { npwp, id },
            );
            return await response.data.unique;
        } catch (error) {
            setFieldError(
                "npwp_lembaga_penerima_bantuan",
                "Gagal memeriksa NPWP.",
            );
            return false;
        }
    };

    const validateNibUnique = async (): Promise<boolean> => {
        const nib = data.form?.nib_lembaga_penerima_bantuan;
        const id = data.form?.id;
        if (!nib) return true;

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.LembagaPenerimaCheckNib}`,
                { nib, id },
            );
            return await response.data.unique;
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

        if (!tanggalMemo || !tahunMemo) return true;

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
        if (beforeSubmit) {
            const allow = await beforeSubmit();
            if (!allow) return;
        }

        const isValid = validateData();
        if (!isValid) return;

        const [isNomorMemoValid, isTanggalMemoValid, isNpwpValid, isNibValid] =
            await Promise.all([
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

        if (hasError) return;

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
                if (method === "post") {
                    Inertia.post(url, data, {
                        onSuccess: (response) => {
                            if (onSuccess) {
                                onSuccess(response);
                            }
                        },
                    });
                } else if (method === "put") {
                    Inertia.put(url, data, {
                        onSuccess: (response) => {
                            if (onSuccess) {
                                onSuccess(response);
                            }
                        },
                    });
                } else if (method === "delete") {
                    Inertia.delete(url, {
                        data,
                        onSuccess: (response) => {
                            if (onSuccess) {
                                onSuccess(response);
                            }
                        },
                    });
                }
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
