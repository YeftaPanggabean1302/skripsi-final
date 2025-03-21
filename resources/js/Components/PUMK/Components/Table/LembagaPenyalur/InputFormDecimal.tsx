import React, { useState } from "react";
import classNames from "classnames";

interface InputFormProperty {
    name: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    type?: "text"; // Restrict type to 'text'
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
    required?: boolean; // New prop to indicate if the field is required
    validateNumber?: boolean; // New prop to validate the input as a number
    addClass?: string;
    disabled?: boolean; // New prop to disable the input element
}

const InputDecimalNumber: React.FC<InputFormProperty> = ({
    name,
    type = "text",
    onChange,
    className = "",
    value = 0, // Default to 0 if no value is provided
    placeholder = "",
    readOnly = false,
    required = false, // Default to false
    validateNumber = true,
    addClass = "",
    disabled = false, // Default to false
}) => {
    const [error, setError] = useState<string | null>(null);

    // Function to format the value for display (with commas)
    const formatValue = (value: string | number) => {
        if (typeof value === "number") {
            return value.toLocaleString("id-ID", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 2,
            });
        }
        return value;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;

        // Remove formatting for validation and number conversion
        const unformattedValue = newValue.replace(/\./g, "").replace(/,/g, ".");

        // Validate for required fields
        if (required && !unformattedValue) {
            setError("Input dibutuhkan.");
        } else if (
            unformattedValue &&
            isNaN(Number(unformattedValue)) &&
            validateNumber
        ) {
            setError("Input harus angka yang valid.");
        } else {
            setError(null);
        }

        // Call onChange with the raw numeric value (unformatted)
        if (!isNaN(Number(unformattedValue))) {
            onChange?.(Number(unformattedValue));
        }
    };

    const handleBlur = () => {
        if (value || value === 0) {
            // Format value when the input loses focus
            const formatted = formatValue(value);
            onChange?.(formatted); // Optionally pass back formatted value on blur
        }
    };

    return (
        <div className={`form-group ${addClass}`}>
            <input
                type={type}
                className={classNames("form-control fs-9", className, {
                    "is-invalid": error,
                })}
                value={formatValue(value)} // Show formatted value for display
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={placeholder}
                readOnly={readOnly}
                name={name}
                id={name} // Added for better accessibility
                style={{ borderRadius: "8px" }}
                disabled={disabled} // Disable the input element if the disabled prop is true
            />
            {error && (
                <div className="error-message fs-10" style={{ color: "red" }}>
                    {error}
                </div>
            )}
        </div>
    );
};

export default InputDecimalNumber;
