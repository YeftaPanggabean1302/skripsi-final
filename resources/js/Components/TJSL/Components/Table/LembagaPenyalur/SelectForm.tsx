import React, { useState } from "react";

interface SelectBoxItem {
    value: string | number;
    label: string | number;
}

interface SelectFormProps {
    addClass?: string; // Optional additional class for styling
    items: SelectBoxItem[];
    onChange?: (value: string) => void; // Callback to handle value change
    value?: string; // Selected value
    required?: boolean; // New prop to indicate if the field is required
    disabledValues?: string[];
    addClassSelect?: string;
    placeholder?: string;
    disabled?: boolean; // New prop to disable the select element
}

const SelectForm: React.FC<SelectFormProps> = ({
    addClass = "",
    items,
    onChange,
    value,
    required = false, // Default to false
    disabledValues = [], // Default to an empty array if not provided
    addClassSelect = "",
    placeholder = "Select an option",
    disabled = false, // Default to false
}) => {
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValue = e.target.value;
        onChange?.(selectedValue); // Call onChange with the selected value

        // Clear the error if a valid selection is made
        if (required && selectedValue === "") {
            setError(`Input is required.`);
        } else {
            setError(null);
        }
    };

    return (
        <div className={`form-group ${addClass}`}>
            <select
                className={`form-control fs-9 ${addClassSelect} ${
                    error ? "is-invalid" : ""
                }`} // Add invalid class if there's an error
                value={value} // Controlled component
                onChange={handleChange} // Handle change event
                style={{ borderRadius: "8px", cursor: "pointer" }}
                disabled={disabled} // Disable the select element if the disabled prop is true
            >
                <option value="">{placeholder}</option>{" "}
                {/* Placeholder option */}
                {items.map((item) => (
                    <option
                        key={item.value}
                        value={item.value}
                        disabled={disabledValues.includes(
                            item.value.toString(),
                        )}
                        style={{
                            backgroundColor: disabledValues.includes(
                                item.value.toString(),
                            )
                                ? "#d3d3d3"
                                : "transparent",
                            color: disabledValues.includes(
                                item.value.toString(),
                            )
                                ? "#888"
                                : "inherit",
                        }}
                    >
                        {item.label}
                    </option>
                ))}
            </select>
            {error && (
                <div className="error-message fs-10" style={{ color: "red" }}>
                    {error}
                </div>
            )}{" "}
            {/* Display error message */}
        </div>
    );
};

export default SelectForm;
