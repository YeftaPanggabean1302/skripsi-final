import React from "react";

interface SelectRadioProps {
    name: string;
    label: string;
    options: { label: string; value: string }[];
    value: string;
    onChange: (value: string) => void;
    errorMessage?: string;
    addClassLabel?: string;
    addClassRadio?: string;
    addClassRadioLabel?: string;
    required?: boolean;
    disabled?: boolean; // Optional prop to disable the radio buttons
}

const SelectRadio: React.FC<SelectRadioProps> = ({
    name,
    label,
    options,
    value,
    onChange,
    errorMessage,
    addClassLabel = "",
    addClassRadio = "",
    addClassRadioLabel = "",
    required = false,
    disabled = false, // Default to false if not provided
}) => {
    return (
        <div className="form-group">
            <label className={addClassLabel + " mb-2"}>
                {label}
                {required && <span style={{ color: "red" }}> *</span>}
            </label>
            <div className="d-flex align-items-center gap-3">
                {options.map((option) => (
                    <div className="form-check form-check-inline" key={option.value}>
                        <input
                            className={"form-check-input " + addClassRadio}
                            type="radio"
                            name={name}
                            id={`${name}_${option.value}`}
                            value={option.value}
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                            required={required}
                            disabled={disabled} // Disable if required
                        />
                        <label className={"form-check-label " + addClassRadioLabel} htmlFor={`${name}_${option.value}`}>
                            {option.label}
                        </label>
                    </div>
                ))}
            </div>
            {errorMessage && (
                <div className="fs-10" style={{ color: "#dc3545", marginTop: ".25rem", fontSize: "80%" }}>
                    {errorMessage}
                </div>
            )}
        </div>
    );
};

export default SelectRadio;
