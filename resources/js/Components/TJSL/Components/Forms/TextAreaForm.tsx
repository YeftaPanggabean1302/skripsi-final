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
    errorMessage?: string; // Prop for error message
    maxLength?: number; // New prop for maximum character limit
    addClassLabel?: string;
    rows?: number;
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
    errorMessage,
    maxLength,
    addClassLabel = "",
    rows = 3,
}: TextAreaProps) => {
    const [error, setError] = useState<string | null>(null);
    const [charCount, setCharCount] = useState<number>((value || "").length);

    // Whenever errorMessage prop changes, update local state
    useEffect(() => {
        setError(errorMessage || null);
    }, [errorMessage]);

    // Check validity whenever the value or required prop changes
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newValue = e.target.value;

        // Check if the new value exceeds the maxLength
        if (maxLength && newValue.length > maxLength) {
            setError(`Maximum ${maxLength} characters allowed.`);
            return; // Prevent further processing if limit is exceeded
        }

        onChange?.(newValue);
        setCharCount(newValue.length);

        // Validate for required fields
        if (required && !newValue) {
            setError(`"${label}" dibutuhkan.`);
        } else {
            setError(null);
        }
    };

    // Update placeholder to include maxLength if provided
    const updatedPlaceholder = maxLength
        ? `${placeholder} (max ${maxLength} characters)`
        : placeholder;

    return (
        <div className="form-group mb-0">
            <label
                className={`text-primary-tjsl fs-8 ${addClassLabel}`}
                htmlFor={name}
            >
                <span>{label}</span>
                {required && <span style={{ color: "red" }}> *</span>}{" "}
                {/* Indicate required field */}
            </label>
            <textarea
                className={`form-control fs-9 ${addClass} ${
                    error ? "is-invalid" : ""
                }`}
                rows={rows}
                placeholder={updatedPlaceholder}
                value={value}
                onChange={handleChange}
                readOnly={readOnly}
                name={name}
                id={name}
                required={required}
                maxLength={maxLength}
            />
            {error && <div className="invalid-feedback fs-10">{error}</div>}
            {maxLength && (
                <div className="char-count fs-9 text-right text-primary-tjsl">
                    {charCount}/{maxLength}
                </div>
            )}
        </div>
    );
};

export default TextAreaForm;
