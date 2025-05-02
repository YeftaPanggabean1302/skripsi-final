import React, { useEffect, useState } from "react";

interface SelectBoxItem {
    value: string | number;
    label: string | number;
}

interface SelectFormProps {
    label: string;
    addClass?: string; // Optional additional class for styling
    items: SelectBoxItem[];
    onChange?: (value: string) => void; // Callback to handle value change
    value?: string | number; // Selected value
    required?: boolean; // New prop to indicate if the field is required
    showErrorByDefault?: boolean;
    errorMessage?: string; // Prop for error message
    placeholderOptions?: string;
    disabled?: boolean; // New prop to disable the select dropdown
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
    disabled = false, // Default to false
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
            setError(`${label} is required.`);
        } else {
            setError(null);
        }
    };

    return (
        <div className={`form-group ${addClass}`}>
            <label>
                <strong>{label}</strong>
                {required && <span style={{ color: "red" }}> *</span>}{" "}
                {/* Indicate required field */}
            </label>
            <select
                disabled={disabled} // New prop to disable the select dropdown
                className={`form-control ${error ? "is-invalid" : ""}`} // Add invalid class if there's an error
                value={value} // Controlled component
                onChange={handleChange} // Handle change event
            >
                <option value="" disabled>
                    {placeholderOptions}
                </option>{" "}
                {/* Placeholder option */}
                {items.map((item) => (
                    <option key={item.value} value={item.value}>
                        {item.label}
                    </option>
                ))}
            </select>
            {error && (
                <div className="invalid-feedback" style={{ color: "red" }}>
                    {error}
                </div>
            )}{" "}
            {/* Display error message */}
        </div>
    );
};

export default SelectForm;
