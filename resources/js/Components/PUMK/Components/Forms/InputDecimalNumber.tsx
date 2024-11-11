import React, { useEffect, useState } from "react";
import classNames from "classnames";

interface InputFormProperty {
    name: string;
    label: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    type?: "text"; // Restrict type to 'text'
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
    required?: boolean; // New prop to indicate if the field is required
}

const InputDecimalNumber: React.FC<InputFormProperty> = ({
    name,
    label,
    type = "text",
    onChange,
    className = "",
    value = 0, // Default to 0 if no value is provided
    placeholder = "",
    readOnly = false,
    required = false, // Default to false
}) => {
    const [error, setError] = useState<string | null>(null);

    // useEffect(() => {
    //     if (required && (!value || value === 0)) {
    //         setError(`${label} is required.`);
    //     } else {
    //         setError(null);
    //     }
    // }, [value, required, label]);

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

        // Remove formatting for validation and number conversion
        const unformattedValue = newValue.replace(/\./g, "").replace(/,/g, ".");

        // Validate for required fields
        if (required && !unformattedValue) {
            setError(`${label} is required.`);
        } else if (unformattedValue && isNaN(Number(unformattedValue))) {
            setError(`${label} must be a valid number.`);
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
        <div className="form-group">
            <label htmlFor={name}>
                <strong>{label}</strong>
                {required && <span style={{ color: "red" }}> *</span>}{" "}
                {/* Indicate required field */}
            </label>
            <input
                type={type}
                className={classNames("form-control", className, {
                    "is-invalid": error,
                })}
                value={formatValue(value)}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={placeholder}
                readOnly={readOnly}
                name={name}
                id={name} // Added for better accessibility
            />
            {error && (
                <div className="invalid-feedback" style={{ color: "red" }}>
                    {error}
                </div>
            )}{" "}
            {/* Display error message */}
        </div>
    );
};

export default InputDecimalNumber;
