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
    required?: boolean; // New prop to indicate if the field dibutuhkan
    errorMessage?: string; // Prop for error message
    addClassLabel?: string;
    badge?: string;
    badgePosition?: string;
    withBadge?: boolean;
    wording?: string; // Optional prop for additional wording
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
    errorMessage,
    addClassLabel = "",
    badge = "Rp",
    badgePosition = "front",
    withBadge = false,
    wording = "", // Optional prop for additional wording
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

        // Remove formatting for validation and number conversion
        const unformattedValue = newValue.replace(/\./g, "").replace(/,/g, ".");

        // Validate for required fields
        if (required && !unformattedValue) {
            setError(`${label} dibutuhkan.`);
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
        <>
            {label && (
                <label
                    className={`text-primary-tjsl fs-8 ${addClassLabel}`}
                    htmlFor={name}
                >
                    <span>{label}</span>
                    {required && <span style={{ color: "red" }}> *</span>}{" "}
                    {/* Indicate required field */}
                </label>
            )}
            <div className="input-group">
                {withBadge &&
                    (badgePosition === "front" ? (
                        <div className="input-group-prepend fs-9">
                            <span
                                className="input-group-text fs-9"
                                id="basic-addon1"
                            >
                                {badge}
                            </span>
                        </div>
                    ) : (
                        ""
                    ))}
                <input
                    type={type}
                    className={classNames("form-control fs-9", className, {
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
                {withBadge &&
                    (badgePosition === "back" ? (
                        <div className="input-group-prepend fs-9">
                            <span
                                className="input-group-text fs-9"
                                id="basic-addon1"
                            >
                                {badge}
                            </span>
                        </div>
                    ) : (
                        ""
                    ))}
                {error && (
                    <div
                        className="invalid-feedback fs-10"
                        style={{ color: "red" }}
                    >
                        {error}
                    </div>
                )}{" "}
                {/* Display error message */}
            </div >
            {wording && (
                <div className="form-text fs-10" style={{ color: "#6c757d", marginLeft: "0" }}>
                    {wording}
                </div>
            )}
        </>
    );
};

export default InputDecimalNumber;
