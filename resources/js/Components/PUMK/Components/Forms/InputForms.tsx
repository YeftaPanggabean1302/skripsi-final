import classNames from "classnames";
import React, { useEffect, useState } from "react";

interface InputFormProperty {
    name: string;
    label: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    type?: "text" | "number" | "date"; // Restrict type to 'text' or 'number'
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
    required?: boolean; // New prop to indicate if the field is required
    maxLength?: number;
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
    maxLength = 20,
}) => {
    const [error, setError] = useState<string | null>(null);

    // Validate for required fields when the value changes
    // useEffect(() => {
    //     if (required && value === "") {
    //         setError(`${label} is required.`);
    //     } else {
    //         setError(null);
    //     }
    // }, [value, required, label]);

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
            setError(`${label} is required.`);
        } else {
            setError(null);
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
                value={value}
                onChange={handleChange}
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
export default InputForm;
