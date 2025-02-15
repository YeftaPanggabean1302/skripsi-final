import { Inertia } from "@inertiajs/inertia";
import moment from "moment";
import React, { useState } from "react";
import Swal from "sweetalert2";
import { object } from "yup";

interface SubmitCovenantButtonProps {
    addClass?: string;
    data: Record<string, any>;
    url: string;
    onSuccess?: (response: any) => void;
    requiredFields?: string[]; // New prop for required fields
    redirectUrl?: string;
    setFieldError?: (field: string, message: string) => void; // Optional error handler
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
            } else if (Array.isArray(fieldValue) && fieldValue.length === 0) {
                errorMessage = `"${field
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" is required.`;
            } else if (
                typeof fieldValue === "object" &&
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

    const [reminders, setReminders] = useState([]);

    const isEndOfMonth = (date) => {
        const inputDate = moment(date);
        const endOfMonth = moment(date).endOf('month');

        return inputDate.isSame(endOfMonth, 'day');
        };

    const generateReminders = () => {
        moment.locale('id');
        data['form']['reminders'] = [];
        const documentName = data['form']['nama_dokumen'];
        const start = moment(data['form']['tanggal_mulai']);
        const end = moment(data['form']['tanggal_akhir']);
        const subEndOfMonth = isEndOfMonth(end) ? 0 : 1;
        const monthDiff = end.month() - start.month() - subEndOfMonth + (12 * (end.year() - start.year()));

        const isMonthly = data['form']['periode'] === 'Bulanan';
        const isQuarterly = data['form']['periode'] === 'Triwulan (Per 3 Bulan)';
        const isSemesterly = data['form']['periode'] === 'Semester (Per 6 Bulan)';
        const isYearly = data['form']['periode'] === 'Tahunan';
        const isCustom = data['form']['periode'] === 'Custom';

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

        let currentNumber = 1;
        for (let i = 0; i <= monthDiff; i += increment) {
            let month = start.clone().add(i, 'months');
            let name = `${documentName} - ${month.format('MMMM')} ${month.year()}`;

            const monthMinimum = monthDiff - i;

            if (!isMonthly) {
                if (monthMinimum < minimum) {
                    break;
                }

                const endPeriodMonth = i + minimum;
                month = start.clone().add(endPeriodMonth, 'months');
            }

            if (isQuarterly) {
                name = `${documentName} - Q${currentNumber} ${month.year()}`;
            } else if (isSemesterly) {
                name = `${documentName} - S${currentNumber} ${month.year()}`;
            } else if (isYearly) {
                name = `${documentName} - ${month.year()}`;
            }

            let dueDate = moment(`${month.format('YYYY-MM')}-${end.format('DD')}`, 'YYYY-MM-DD');
            if (!dueDate.isValid()) {
                dueDate = month.endOf('month');
            }

            data['form']['reminders'].push({
                name: name,
                dueDate: dueDate.format('YYYY-MM-DD')
            });

            currentNumber++;
        }

        /* if (data['form']['periode'] === 'Bulanan') {
            for (let i = 0; i <= monthDiff; i++) {
                if (i === 12) {
                    break;
                }
                const month = start.clone().add(i, 'months');
                const name = `${documentName} - ${month.format('MMMM')} ${month.year()}`;

                let dueDate = moment(`${month.format('YYYY-MM')}-${end.date()}`, 'YYYY-MM-DD');
                if (!dueDate.isValid()) {
                    dueDate = month.endOf('month');
                }

                data['form']['reminders'].push({
                    name: name,
                    dueDate: dueDate.format('YYYY-MM-DD')
                });
            }
        } else if (data['form']['periode'] === 'Triwulan (Per 3 Bulan)') {
            let currentQuarter = 1;
            for (let i = 0; i <= monthDiff; i+=3) {
                const quarter = monthDiff - i;
                if (quarter < 2) {
                    break;
                }

                const endQuarterMonth = i + 2;
                const month = start.clone().add(endQuarterMonth, 'months');
                const name = `${documentName} - Q${currentQuarter} ${month.year()}`;

                let dueDate = moment(`${month.format('YYYY-MM')}-${end.format('DD')}`, 'YYYY-MM-DD');
                if (!dueDate.isValid()) {
                    dueDate = month.endOf('month');
                }

                data['form']['reminders'].push({
                    name: name,
                    dueDate: dueDate.format('YYYY-MM-DD')
                });

                currentQuarter++;
            }
        } else if (data['form']['periode'] === 'Semester (Per 6 Bulan)') {
            let currentSemester = 1;
            for (let i = 0; i <= monthDiff; i+=6) {
                const quarter = monthDiff - i;
                if (quarter < 5) {
                    break;
                }

                const endQuarterMonth = i + 5;
                const month = start.clone().add(endQuarterMonth, 'months');
                const name = `${documentName} - S${currentSemester} ${month.year()}`;

                let dueDate = moment(`${month.format('YYYY-MM')}-${end.format('DD')}`, 'YYYY-MM-DD');
                if (!dueDate.isValid()) {
                    dueDate = month.endOf('month');
                }

                data['form']['reminders'].push({
                    name: name,
                    dueDate: dueDate.format('YYYY-MM-DD')
                });

                currentSemester++;
            }
        } */
        /* else if (formState.periode === 'Tahunan') {
            reminders.push(`${documentName} - ${start.year()}`);
        } else if (formState.periode === 'Custom') {
            // const customDate = new Date(endDate);
            // reminders.push(`${documentName} - ${customDate.toLocaleDateString()}`);
        } */
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        // Validate the form data
        const isValid = validateData();

        if (!isValid) {
            return; // Stop the form submission process
        } else {
            generateReminders();

            let reminders = ``;
            data['form']['reminders'].map(element => {
                reminders += `<div class="fs-8 text-primary-pumk border-primary-pumk bg-white rounded-lg p-2">
                    ${element.name}
                </div>`
            });

            Swal.fire({
                title: "Apakah Anda Yakin Untuk Menyimpan Data Ini?",
                html: `
                    <div class="text-primary-pumk fs-8 mb-2 text-left">
                        Nama Dokumen
                    </div>
                    <div class="rounded-lg text-left px-2 py-3" style="background-color: #f0f0f4;">
                        <div class="d-flex flex-wrap gap-lg">
                            ${reminders}
                        </div>
                    </div>
                `,
                showCancelButton: true,
                confirmButtonColor: "#016A4B",
                cancelButtonColor: "#E7242A",
                confirmButtonText: "Simpan",
                cancelButtonText: "Batal",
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
