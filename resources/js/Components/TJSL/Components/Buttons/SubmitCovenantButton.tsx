import { Inertia } from "@inertiajs/inertia";
import moment from "moment";
import React, { useState } from "react";
import Swal from "sweetalert2";

interface SubmitCovenantButtonProps {
    addClass?: string;
    data: Record<string, any>;
    url: string;
    onSuccess?: (response: any) => void;
    requiredFields?: string[]; // New prop for required fields
    redirectUrl?: string;
    setFieldError?: (field: string, message: string | null) => void; // Optional error handler (allow null to clear)
    onClick?: () => void;
}

export const SubmitCovenantButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
    redirectUrl = "/",
    setFieldError = () => {}, // Default to a no-op function if not provided
    onClick = () => {},
}: SubmitCovenantButtonProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const validateData = () => {
        let errorFound = false;

        const isCustom =
            data && data["form"] && data["form"]["periode"] === "Custom";

        // Clear previous errors if setFieldError is provided
        if (setFieldError) {
            // Don't clear date-related or row-specific errors here because
            // generateReminders / timedReminders may set them again.
            requiredFields.forEach((field) => {
                if (
                    field === "tanggal_mulai" ||
                    field === "tanggal_akhir" ||
                    /^rows/.test(field)
                ) {
                    // skip clearing date and rows here
                    return;
                }
                setFieldError(field, null); // Clear previous errors for other fields
            });

            // Ensure any existing row errors are cleared explicitly (controlled)
            // so we don't accidentally suppress them when generator runs.
            if (data && Array.isArray(data.rows)) {
                data.rows.forEach((_, idx) => {
                    setFieldError(`rows[${idx}].nama_dokumen`, null);
                    setFieldError(`rows[${idx}].batas_waktu`, null);
                });
            }
        }

        for (const field of requiredFields) {
            // Skip any row-specific requiredFields in this generic loop.
            // Row fields are validated in the rows validation block below (only for Custom periode).
            if (/^rows/.test(field)) {
                continue;
            }

            // If periode is Custom, tanggal_mulai / tanggal_akhir are not required here.
            if (
                isCustom &&
                (field === "tanggal_mulai" || field === "tanggal_akhir")
            ) {
                continue;
            }

            const fieldValue = data["form"][field];

            let errorMessage = null;

            // Check for required field validation
            if (fieldValue == null || fieldValue === "") {
                errorMessage = `"${field
                    .replace(/pks/gi, "PKS")
                    .replace(/pasal/gi, "Pasal / Nomor")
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
                    .replace(/pasal/gi, "Pasal / Nomor")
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
                    .replace(/pasal/gi, "Pasal / Nomor")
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
                    .replace(/pasal/gi, "Pasal / Nomor")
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
                    .replace(/pasal/gi, "Pasal / Nomor")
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

        // Validate rows
        if (isCustom) {
            data["rows"].forEach((row, index) => {
                for (const field in row) {
                    const fieldValue = row[field];

                    let errorMessage = null;

                    // Check for required field validation
                    if (fieldValue == null || fieldValue === "") {
                        errorMessage = `"${field
                            .replace(/pks/gi, "PKS")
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
                            .replace(
                                /_./g,
                                (match) => " " + match.charAt(1).toUpperCase(),
                            )
                            .replace(/^./, (match) =>
                                match.toUpperCase(),
                            )}" dibutuhkan.`;
                    } else if (
                        typeof fieldValue === "string" &&
                        !fieldValue.trim()
                    ) {
                        errorMessage = `"${field
                            .replace(/pks/gi, "PKS")
                            .replace(
                                /_./g,
                                (match) => " " + match.charAt(1).toUpperCase(),
                            )
                            .replace(/^./, (match) =>
                                match.toUpperCase(),
                            )}" dibutuhkan.`;
                    } else if (
                        Array.isArray(fieldValue) &&
                        fieldValue.length === 0
                    ) {
                        errorMessage = `"${field
                            .replace(/pks/gi, "PKS")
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
                            setFieldError(
                                `rows[${index}].${field}`,
                                errorMessage,
                            );
                        }
                    }
                }
            });
        }

        return !errorFound;
    };

    const isEndOfMonth = (date) => {
        const inputDate = moment(date);
        const endOfMonth = moment(date).endOf("month");

        return inputDate.isSame(endOfMonth, "day");
    };

    const timedReminders = () => {
        const documentName =
            data["form"]["nama_covenant_lainnya"] != ""
                ? data["form"]["nama_covenant_lainnya"]
                : data["form"]["nama_covenant"];

        const start = moment(data["form"]["tanggal_mulai"]);
        const end = moment(data["form"]["tanggal_akhir"]);

        const isMonthly = data["form"]["periode"] === "Bulanan";
        const isQuarterly =
            data["form"]["periode"] === "Triwulan (Per 3 Bulan)";
        const isSemesterly =
            data["form"]["periode"] === "Semester (Per 6 Bulan)";
        const isYearly = data["form"]["periode"] === "Tahunan";

        let increment = 1;
        let minimum = 0;
        if (isQuarterly) {
            increment = 3;
            minimum = 2;
        } else if (isSemesterly) {
            increment = 6;
            minimum = 5;
        } else if (isYearly) {
            increment = 12;
            minimum = 11;
        }

        const subEndOfMonth = isEndOfMonth(end) ? 0 : 1; // calculate period without end of month

        const monthDiff =
            end.month() - start.month() - 1 + 12 * (end.year() - start.year());

        let errorMessage = null;
        if (monthDiff < minimum) {
            errorMessage = "Rentan waktu yang dipilih kurang dari periode";
            setFieldError("tanggal_mulai", errorMessage);
            setFieldError("tanggal_akhir", errorMessage);

            return false;
        }

        let currentNumber = 1;
        for (let i = 0; i <= monthDiff; i += increment) {
            let month = start.clone().add(i, "months");
            let name = `${documentName} - ${month.format(
                "MMMM",
            )} ${month.year()}`;

            const monthMinimum = monthDiff - i;

            if (!isMonthly) {
                if (monthMinimum < minimum) {
                    break;
                }

                const endPeriodMonth = i + minimum;
                month = start.clone().add(endPeriodMonth, "months");
            }

            if (isQuarterly) {
                name = `${documentName} - Q${currentNumber} ${month.year()}`;
            } else if (isSemesterly) {
                name = `${documentName} - S${currentNumber} ${month.year()}`;
            } else if (isYearly) {
                name = `${documentName} - ${month.year()}`;
            }

            let dueDate = moment(
                `${month.format("YYYY-MM")}-${start.format("DD")}`,
                "YYYY-MM-DD",
            ).add(1, "M");
            if (!dueDate.isValid()) {
                dueDate = month.add(1, "M").endOf("month");
            }

            data["form"]["reminders"].push({
                name: name,
                dueDate: dueDate.format("YYYY-MM-DD"),
            });

            currentNumber++;
        }

        const modulus = (monthDiff + 1) % increment;

        return modulus > 0 ? modulus : true;
    };

    const customReminders = () => {
        data.rows.map((element: any) => {
            const dueDate = moment(element.batas_waktu, "YYYY-MM-DD");
            const anotherName =
                data["form"]["nama_covenant_lainnya"] != ""
                    ? data["form"]["nama_covenant_lainnya"]
                    : data["form"]["nama_covenant"];

            const name = anotherName + " - " + dueDate.format("DD MMMM YYYY");
            data["form"]["reminders"].push({
                name: name,
                dueDate: element.batas_waktu,
            });
        });
    };

    const generateReminders = () => {
        moment.locale("id");
        data["form"]["reminders"] = [];

        const isCustom = data["form"]["periode"] === "Custom";
        if (isCustom) {
            customReminders();

            return true;
        }

        return timedReminders();
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        // Validate the form data
        const isValid = validateData();

        // const isValidationReminders = validateReminders();

        if (!isValid) {
            return; // Stop the form submission process
        } else {
            const isValidReminders = generateReminders();
            if (!isValidReminders) {
                return;
            }

            if (isValidReminders !== true) {
                Swal.fire({
                    html: `
                        <div class="fs-6 mt-4 font-weight-bold">
                            Rentan Waktu yang dipilih tidak sesuai dengan periode. Apakah anda yakin untuk melanjutkan untuk membuat dokumen covenant?
                        </div>
                    `,
                    imageUrl: "/images/alert/alert-delete.svg", // Replace with your image URL
                    imageWidth: 250,
                    imageHeight: 250,
                    imageAlt: "Custom Image",
                    showCancelButton: true,
                    confirmButtonColor: "var(--primary-tjsl)",
                    cancelButtonColor: "#E7242A",
                    confirmButtonText: "Ya, Lanjutkan",
                    cancelButtonText: "Batal",
                    reverseButtons: true,
                    customClass: {
                        confirmButton: "border-radius-tjsl fs-8",
                        cancelButton: "border-radius-tjsl fs-8",
                        title: "fw-bolder fs-5",
                    },
                }).then((result) => {
                    if (result.isConfirmed) {
                        confirmSubmit(e);
                    }
                });
            } else {
                confirmSubmit(e);
            }
        }
    };

    const confirmSubmit = (e) => {
        let reminders = ``;

        data["form"]["reminders"].map((element) => {
            reminders += `<div class="fs-8 text-primary-tjsl border-primary-tjsl bg-white rounded-lg p-2">
                ${element.name}
            </div>`;
        });

        Swal.fire({
            html: `
                <div class="text-primary-tjsl fs-8 mb-2 text-left">
                    Nama Dokumen
                </div>
                <div class="rounded-lg text-left px-2 py-3" style="background-color: #f0f0f4;">
                    <div class="d-flex flex-wrap gap-lg">
                        ${reminders}
                    </div>
                </div>
                <div class="fs-6 mt-4 font-weight-bold">Apakah Anda Yakin Untuk Menyimpan Data Ini?</div>
            `,
            showCancelButton: true,
            confirmButtonColor: "var(--primary-tjsl)",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Simpan",
            cancelButtonText: "Batal",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-tjsl fs-8",
                cancelButton: "border-radius-tjsl fs-8",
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
                });
            }
        });
    };

    return (
        <button
            type="button"
            className={`btn btn-primary-tjsl fs-8 ${addClass}`}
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
    );
};
