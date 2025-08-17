import React from "react";
import classNames from "classnames";

interface InputFormProperty {
    name: string;
    label: string;
    value?: string | number;
    placeholder?: string;
    className?: string;
    type?: "text";
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
    required?: boolean;
    errorMessage?: string;
    addClassLabel?: string;
    badge?: string;
    badgePosition?: "front" | "back";
    withBadge?: boolean;
    wording?: string;
    onBlur?: () => void; // added
}

const InputValidationJumlah: React.FC<InputFormProperty> = ({
    name,
    label,
    type = "text",
    onChange,
    className = "",
    value = 0,
    placeholder = "",
    readOnly = false,
    required = false,
    errorMessage,
    addClassLabel = "",
    badge = "Rp",
    badgePosition = "front",
    withBadge = false,
    wording = "",
    onBlur, // added
}) => {
    const formatValue = (val: string | number) => {
        const numberValue = parseFloat(
            String(val).replace(/\./g, "").replace(/,/g, "."),
        );
        return isNaN(numberValue)
            ? ""
            : numberValue.toLocaleString("id-ID", {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 2,
              });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value;
        const unformattedValue = rawValue.replace(/\./g, "").replace(/,/g, "");
        onChange?.(unformattedValue);
    };

    const handleBlur = () => {
        if (value || value === 0) {
            const formatted = formatValue(value);
            onChange?.(formatted);
        }
        onBlur?.(); // invoke external blur
    };

    return (
        <>
            {label && (
                <label
                    htmlFor={name}
                    className={classNames(
                        "text-primary-tjsl fs-8",
                        addClassLabel,
                    )}
                >
                    {label}
                    {required && <span style={{ color: "red" }}> *</span>}
                </label>
            )}

            <div className="input-group">
                {withBadge && badgePosition === "front" && (
                    <div className="input-group-prepend fs-9">
                        <span className="input-group-text fs-9">{badge}</span>
                    </div>
                )}

                <input
                    type={type}
                    className={classNames("form-control fs-9", className, {
                        "is-invalid": !!errorMessage,
                    })}
                    value={formatValue(value)}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={placeholder}
                    readOnly={readOnly}
                    name={name}
                    id={name}
                />

                {withBadge && badgePosition === "back" && (
                    <div className="input-group-append fs-9">
                        <span className="input-group-text fs-9">{badge}</span>
                    </div>
                )}
            </div>

            {errorMessage && (
                <div
                    className="invalid-feedback d-block fs-10"
                    style={{ color: "red" }}
                >
                    {errorMessage}
                </div>
            )}

            {wording && (
                <div className="form-text fs-10" style={{ color: "#6c757d" }}>
                    {wording}
                </div>
            )}
        </>
    );
};

export default InputValidationJumlah;
