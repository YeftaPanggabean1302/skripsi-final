import classNames from "classnames";
import React, { useState } from "react";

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
}) => {
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue =
            type === "number" ? Number(e.target.value) : e.target.value;
        onChange?.(newValue);

        // Clear the error if there's a valid input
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
                <div className="error-message" style={{ color: "red" }}>
                    {error}
                </div>
            )}{" "}
            {/* Display error message */}
        </div>
    );
};
export default InputForm;
