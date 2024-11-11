import React, { useState, useEffect } from "react";

interface TextAreaProps {
    label: string;
    addClass?: string;
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
    readOnly?: boolean;
    name: string;
    required?: boolean;
}

const TextAreaForm = ({
    label,
    addClass = "",
    placeholder = "",
    value = "",
    onChange,
    readOnly = false,
    name,
    required = false,
}: TextAreaProps) => {
    const [error, setError] = useState<string | null>(null);

    // useEffect(() => {
    //     // Check for required validation on initial render or when value changes
    //     if (required && value === "") {
    //         setError(`${label} is required.`);
    //     } else {
    //         setError(null);
    //     }
    // }, [value, required, label]);

    // Check validity whenever the value or required prop changes
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newValue = e.target.value;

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
            <textarea
                className={`form-control ${addClass} ${
                    error ? "is-invalid" : ""
                }`}
                rows={3}
                placeholder={placeholder}
                value={value}
                onChange={handleChange}
                readOnly={readOnly}
                name={name}
                id={name}
                required={required}
            />
            {error && <div className="invalid-feedback">{error}</div>}
        </div>
    );
};

export default TextAreaForm;
