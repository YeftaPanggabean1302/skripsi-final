import classNames from "classnames";
import { isNull, max } from "lodash";
import React, { useEffect, useState } from "react";

interface InputFormProperty {
    name: string;
    label?: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    type?: "text" | "number" | "date" | "month" | "password"; // Restrict type to allowed inputs
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
    required?: boolean; // New prop to indicate if the field dibutuhkan
    minLength?: number;
    maxLength?: number;
    errorMessage?: string; // Prop for error message
    addClassLabel?: string;
    min?: string;
}

const InputForm: React.FC<InputFormProperty> = ({
    name,
    label,
    type = "text",
    onChange,
    className = "",
    value,
    placeholder = "",
    readOnly = false,
    required = false, // Default to false
    maxLength = 50,
    minLength = 3,
    errorMessage,
    addClassLabel = "",
    min = "",
}) => {
    const [error, setError] = useState<string | null>(null);

    // Whenever errorMessage prop changes, update local state
    useEffect(() => {
        setError(errorMessage || null);
    }, [errorMessage]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let newValue =
            type === "number" ? Number(e.target.value) : e.target.value;

        // Only apply truncation for "text" type inputs
        if (
            type === "text" &&
            typeof newValue === "string" &&
            newValue.length > maxLength
        ) {
            newValue = newValue.slice(0, maxLength); // Truncate if it's text and exceeds maxLength
        }

        onChange?.(newValue);

        // Validate for required fields
        if (required && !newValue) {
            let errorMessage = null;

            // Check for required field validation
            if (newValue == null || newValue === "") {
                errorMessage = `"${name
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/pic/gi, "PIC")
                    .replace(/npwp/gi, "NPWP")
                    .replace(/nib/gi, "NIB")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            } else if (typeof newValue === "string" && !newValue.trim()) {
                errorMessage = `"${name
                    .replace(/pks/gi, "PKS")
                    .replace(/fpkk/gi, "FPKK")
                    .replace(/pumk/gi, "PUMK")
                    .replace(/pic/gi, "PIC")
                    .replace(/npwp/gi, "NPWP")
                    .replace(/nib/gi, "NIB")
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }

            if (
                name == "total_bayar_ke_SMI" &&
                (newValue == "" || newValue == "0")
            ) {
                errorMessage = `"${name
                    .replace(
                        /_./g,
                        (match) => " " + match.charAt(1).toUpperCase(),
                    )
                    .replace(/^./, (match) =>
                        match.toUpperCase(),
                    )}" dibutuhkan.`;
            }

            if (name == "jenis_stakeholder") {
                errorMessage = `"Nama Jenis Stakeholder" dibutuhkan.`;
            }

            if (
                name == "persentase_jasa_admin_porsi_BUMN" &&
                (newValue == "" || newValue == "0" || isNull(newValue))
            ) {
                errorMessage = `"Persentase Jasa Admin PT SMI" dibutuhkan.`;
            }

            if (
                name == "persentase_jasa_admin_porsi_BAV_PMVD" &&
                (newValue == "" || newValue == "0" || isNull(newValue))
            ) {
                errorMessage = `"Persentase Jasa Admin Penyalur" dibutuhkan.`;
            }
            setError(errorMessage);
        } else if (
            minLength &&
            typeof newValue === "string" &&
            newValue.length < minLength
        ) {
            setError(`${label} must be at least ${minLength} characters long.`);
        } else {
            setError(null);
        }
    };

    const updatedPlaceholder =
        !placeholder || placeholder.trim() === ""
            ? ""
            : maxLength
            ? `${placeholder} (max ${maxLength} characters)`
            : placeholder;

    return (
        <div className="form-group m-0">
            {label && (
                <label
                    className={`text-primary-tjsl fs-8 ${addClassLabel}`}
                    htmlFor={name}
                >
                    <span>{label}</span>
                    {required && <span style={{ color: "red" }}> *</span>}{" "}
                    {/* Indicate required field */}
                </label>
            )}
            <input
                type={type}
                className={classNames("form-control fs-9", className, {
                    "is-invalid": error,
                })}
                value={value}
                onChange={handleChange}
                placeholder={updatedPlaceholder}
                readOnly={readOnly}
                name={name}
                id={name} // Added for better accessibility
                style={{ borderRadius: "8px" }}
                {...(min !== "" ? { min: min } : "")}
            />
            {error && (
                <div
                    className="invalid-feedback fs-10"
                    style={{ color: "red" }}
                >
                    {error}
                </div>
            )}{" "}
            {/* Display error message */}
        </div>
    );
};
export default InputForm;
