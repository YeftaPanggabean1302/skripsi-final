import React, { useEffect, useState } from "react";

interface SelectBoxItem {
    id?: string | number; // Optional id for backward compatibility
    value: string | number;
    label: string | number;
}

interface SelectFormProps {
    label: string;
    addClass?: string; // Optional additional class for styling
    items: SelectBoxItem[];
    onChange?: (value: string) => void; // Callback to handle value change
    value?: string | number; // Selected value
    required?: boolean; // New prop to indicate if the field dibutuhkan
    showErrorByDefault?: boolean;
    errorMessage?: string; // Prop for error message
    placeholderOptions?: string;
    addClassLabel?: string;
    addClassSelect?: string;
    disabled?: boolean;
}

const SelectForm: React.FC<SelectFormProps> = ({
    label,
    addClass = "",
    items,
    onChange,
    value,
    required = false, // Default to false
    errorMessage,
    placeholderOptions = "Select Options",
    addClassLabel = "",
    addClassSelect = "",
    disabled = false,
}) => {
    const [error, setError] = useState<string | null>(null);

    // Whenever errorMessage prop changes, update local state
    useEffect(() => {
        setError(errorMessage || null);
    }, [errorMessage]);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValue = e.target.value;
        onChange?.(selectedValue); // Call onChange with the selected value

        // Clear the error if a valid selection is made
        if (required && selectedValue === "") {
            setError(`${label} dibutuhkan.`);
        } else {
            setError(null);
        }
    };

    return (
        <div className={`form-group mb-0 ${addClass}`}>
            {label && (
                <label className={`text-primary-tjsl fs-8 ${addClassLabel}`}>
                    <span>{label}</span>
                    {required && <span style={{ color: "red" }}> *</span>}{" "}
                    {/* Indicate required field */}
                </label>
            )}
            <select
                className={`form-control fs-9 ${addClassSelect} ${
                    error ? "is-invalid" : ""
                }`} // Add invalid class if there's an error
                value={value} // Controlled component
                onChange={handleChange} // Handle change event
                style={{ borderRadius: "8px", cursor: "pointer" }}
                disabled={disabled}
            >
                <option value="" disabled>
                    {placeholderOptions}
                </option>{" "}
                {/* Placeholder option */}
                {items.map((item) => (
                    <option key={item.value} value={item.id !== undefined ? item.id : item.value}>
                        {item.label}
                    </option>
                ))}
            </select>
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

export default SelectForm;
