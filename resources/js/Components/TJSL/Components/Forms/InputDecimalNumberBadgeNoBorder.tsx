import React, { useEffect, useState } from "react";
import classNames from "classnames";

interface InputFormProperty {
    name: string;
    label?: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    type?: "text"; // Restrict type to 'text'
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
    required?: boolean; // New prop to indicate if the field is required
    errorMessage?: string; // Prop for error message
    badge?: string;
    badgePosition?: string;
    formatText?: boolean;
    addClassLabel?: string;
    addClassBadge?: string;
}

const InputDecimalNumberBadgeNoBorder: React.FC<InputFormProperty> = ({
    name,
    label = "",
    type = "text",
    onChange,
    className = "",
    value = null, // Default to 0 if no value is provided
    placeholder = "",
    readOnly = false,
    required = false, // Default to false
    errorMessage,
    badge = "%",
    badgePosition = "front",
    formatText = true,
    addClassLabel = "",
    addClassBadge = "",
}) => {
    const [error, setError] = useState<string | null>(null);

    // Whenever errorMessage prop changes, update local state
    useEffect(() => {
        setError(errorMessage || null);
    }, [errorMessage]);

    const formatValue = (value: string | number) => {
        const numberValue = parseFloat(
            String(value).replace(/\./g, "").replace(/,/g, "."),
        );
        return isNaN(numberValue)
            ? ""
            : numberValue.toLocaleString("id-ID", {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 2,
              });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;

        // Allow input of thousands separators and decimal comma
        const unformattedValue = newValue.replace(/\./g, "").replace(/,/g, ".");

        // Validate for required fields
        if (required && !unformattedValue) {
            setError(`${label} dibutuhkan.`);
        } else if (unformattedValue && isNaN(Number(unformattedValue))) {
            setError(`${label} harus angka yang valid.`);
        } else {
            setError(null);
        }

        // Call onChange with the unformatted value
        onChange?.(unformattedValue);
    };

    const handleBlur = () => {
        if (value || value === 0) {
            // Format value when the input loses focus
            const formatted = formatValue(value);
            onChange?.(formatted);
        }
    };

    return (
        <div className="input-group border-0" style={{ borderRadius: "8px" }}>
            {label ? (
                <label
                    className={`text-primary-pumk fs-8 ${addClassLabel}`}
                    htmlFor={name}
                >
                    <strong>{label}</strong>
                    {required && <span style={{ color: "red" }}> *</span>}{" "}
                    {/* Indicate required field */}
                </label>
            ) : (
                ""
            )}
            {badgePosition === "front" ? (
                <div className="input-group-prepend">
                    <span
                        className={`input-group-text fs-9 border-0 bg-transparent ${addClassBadge}`}
                        id="basic-addon1"
                    >
                        {badge}
                    </span>
                </div>
            ) : (
                ""
            )}
            <input
                type={type}
                className={classNames(
                    "form-control fs-9 border-left-0 border-right-0 border-top-0 bg-transparent",
                    className,
                    {
                        "border-bottom-0": !error,
                        "is-invalid": error,
                    },
                )}
                value={formatText ? formatValue(value) : value}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={placeholder}
                readOnly={readOnly}
                name={name}
                id={name} // Added for better accessibility
                style={{ borderRadius: "8-px" }}
            />
            {badgePosition === "back" ? (
                <div className="input-group-prepend fs-9">
                    <span
                        className={`input-group-text fs-9 ${addClassBadge}`}
                        id="basic-addon1"
                    >
                        {badge}
                    </span>
                </div>
            ) : (
                ""
            )}
            {error && (
                <div
                    className="invalid-feedback fs-10 text-right"
                    style={{ color: "red" }}
                >
                    {error}
                </div>
            )}{" "}
            {/* Display error message */}
        </div>
    );
};

export default InputDecimalNumberBadgeNoBorder;
