import { Inertia } from "@inertiajs/inertia";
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
    isDisabled?: boolean;
}

export const SubmitButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [],
    redirectUrl = "/",
    setFieldError = () => {},
    isDisabled = false,
}: SubmitButtonProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Clear all errors before validation
    const clearAllErrors = () => {
        if (data.form.form.media) {
            setFieldError("media", "");
        }

        // Clear email errors if email is selected
        if (data.form.form.media.some((m) => m.value === "email")) {
            setFieldError("email.modul", "");
            setFieldError("email.trigger", "");
            setFieldError("email.schedule", "");
            setFieldError("email.due_date", "");
            setFieldError("email.subject", "");
            setFieldError("email.to", "");
            setFieldError("email.body_email", "");
        }

        // Clear system errors if system is selected
        if (data.form.form.media.some((m) => m.value === "system")) {
            setFieldError("system.modul", "");
            setFieldError("system.trigger", "");
            setFieldError("system.schedule", "");
            setFieldError("system.due_date", "");
            setFieldError("system.subject", "");
            setFieldError("system.body_notifikasi", "");
        }
    };

    const validateData = () => {
        let isValid = true;

        // First clear all previous errors
        clearAllErrors();

        // Validate if media is selected
        if (!data.form.form.media || data.form.form.media.length === 0) {
            setFieldError("media", "Media harus dibutuhkan.");
            isValid = false;
        }

        // If email is selected as media, validate email fields
        if (data.form.form.media.some((m) => m.value === "email")) {
            const emailData = data.form.form.email[0];

            // Validate required email fields
            if (!emailData.modul) {
                setFieldError("email.modul", "Modul harus dibutuhkan.");
                isValid = false;
            }

            if (!emailData.trigger) {
                setFieldError("email.trigger", "Trigger harus dibutuhkan.");
                isValid = false;
            }

            if (!emailData.to) {
                setFieldError("email.to", "To harus dibutuhkan.");
                isValid = false;
            }

            if (!emailData.bcc) {
                setFieldError("email.bcc", "Bcc harus dibutuhkan.");
                isValid = false;
            }

            if (!emailData.cc) {
                setFieldError("email.cc", "CC harus dibutuhkan.");
                isValid = false;
            }

            if (!emailData.schedule) {
                setFieldError("email.schedule", "Schedule harus dibutuhkan.");
                isValid = false;
            }

            // Special validation for weekly and monthly schedules
            if (emailData.schedule === "weekly") {
                if (
                    !data.form.due_date.weekly.email ||
                    data.form.due_date.weekly.email.length === 0
                ) {
                    setFieldError(
                        "email.due_date",
                        "Due Date harus dibutuhkan minimal 1 hari.",
                    );
                    isValid = false;
                }
            } else if (emailData.schedule === "monthly") {
                if (
                    !data.form.due_date.monthly.email ||
                    data.form.due_date.monthly.email.length === 0
                ) {
                    setFieldError(
                        "email.due_date",
                        "Due Date harus dibutuhkan minimal 1 tanggal.",
                    );
                    isValid = false;
                }
            } else if (!emailData.due_date) {
                // For d+ and d- schedules
                setFieldError("email.due_date", "Due Date harus dibutuhkan.");
                isValid = false;
            }

            if (!emailData.subject) {
                setFieldError("email.subject", "Subject harus diisi.");
                isValid = false;
            }

            // Improved validation for body_email
            if (
                !emailData.body_email ||
                emailData.body_email === "<p><br></p>" ||
                emailData.body_email === "<p></p>"
            ) {
                setFieldError(
                    "email.body_email",
                    "Isi notifikasi harus diisi.",
                );
                isValid = false;
            }
        }

        // If system is selected as media, validate system fields
        if (data.form.form.media.some((m) => m.value === "system")) {
            const systemData = data.form.form.system[0];

            // Validate required system fields
            if (!systemData.modul) {
                setFieldError("system.modul", "Modul harus dibutuhkan.");
                isValid = false;
            }

            if (!systemData.trigger) {
                setFieldError("system.trigger", "Trigger harus dibutuhkan.");
                isValid = false;
            }

            if (!systemData.schedule) {
                setFieldError("system.schedule", "Schedule harus dibutuhkan.");
                isValid = false;
            }

            // Special validation for weekly and monthly schedules
            if (systemData.schedule === "weekly") {
                if (
                    !data.form.due_date.weekly.system ||
                    data.form.due_date.weekly.system.length === 0
                ) {
                    setFieldError(
                        "system.due_date",
                        "Due Date harus dibutuhkan minimal 1 hari.",
                    );
                    isValid = false;
                }
            } else if (systemData.schedule === "monthly") {
                if (
                    !data.form.due_date.monthly.system ||
                    data.form.due_date.monthly.system.length === 0
                ) {
                    setFieldError(
                        "system.due_date",
                        "Due Date harus dibutuhkan minimal 1 tanggal.",
                    );
                    isValid = false;
                }
            } else if (!systemData.due_date) {
                // For d+ and d- schedules
                setFieldError("system.due_date", "Due Date harus dibutuhkan.");
                isValid = false;
            }

            if (!systemData.subject) {
                setFieldError("system.subject", "Subject harus diisi.");
                isValid = false;
            }

            // Improved validation for body_notifikasi
            if (
                !systemData.body_notifikasi ||
                systemData.body_notifikasi === "<p><br></p>" ||
                systemData.body_notifikasi === "<p></p>"
            ) {
                setFieldError(
                    "system.body_notifikasi",
                    "Isi notifikasi harus diisi.",
                );
                isValid = false;
            }
        }

        return isValid;
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        // Validate the form data
        const isValid = validateData();

        if (!isValid) {
            return; // Stop the form submission process
        } else {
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
                    confirmButton: "border-radius-pumk fs-8",
                    cancelButton: "border-radius-pumk fs-8",
                    title: "fw-bolder fs-5",
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    e.preventDefault();

                    // Set submitting state
                    setIsSubmitting(true);

                    // Post the data
                    Inertia.post(url, data, {
                        onSuccess: (response) => {
                            if (onSuccess) {
                                onSuccess(response);
                            }
                        },
                        onError: (errors) => {
                            // Handle server-side validation errors
                            setIsSubmitting(false);

                            // Display validation errors from the server
                            Object.keys(errors).forEach((field) => {
                                setFieldError(field, errors[field]);
                            });
                        },
                    });
                }
            });
        }
    };

    return (
        <button
            type="button"
            className={`btn btn-primary-pumk fs-8 ${addClass}`}
            onClick={handleSubmit}
            disabled={isSubmitting || isDisabled}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
                opacity: isDisabled ? 0.65 : 1,
            }}
        >
            {isSubmitting ? "Menyimpan..." : "Simpan"}
        </button>
    );
};
