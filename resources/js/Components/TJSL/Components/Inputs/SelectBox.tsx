import React from "react";

interface SelectBoxItem {
    value: string | number;
    label: string | number;
}

interface SelectBoxProps {
    label?: string;
    addClass?: string;
    addStyle?: {};
    items: SelectBoxItem[];
    defaultValue?: string | number;
    onChange?: (value: string | number) => void;
    placeholderOptions?: string;
    showPlaceHolder?: boolean;
    showError?: string;
    disabled?: boolean;
    selectAll?: boolean;
}

const SelectBox: React.FC<SelectBoxProps> = ({
    label,
    addClass = "",
    addStyle = {},
    items,
    defaultValue,
    onChange,
    placeholderOptions = "Select Options",
    showPlaceHolder = true,
    showError = "",
    disabled = false,
    selectAll = false,
}) => {
    return (
        <>
            {label && <label>{label}</label>}
            <select
                className={`form-control fs-9 ${addClass}`}
                value={defaultValue}
                onChange={(e) => onChange && onChange(e.target.value)}
                aria-label={label}
                disabled={disabled}
                style={addStyle}
            >
                {showPlaceHolder && (
                    <option value="" disabled={selectAll ? false : true}>
                        {placeholderOptions}
                    </option>
                )}
                {items.map((item) => (
                    <option key={item.value} value={item.value}>
                        {item.label}
                    </option>
                ))}
            </select>
            {showError && (
                <div
                    className="text-danger mt-2"
                    style={{ fontSize: "0.8rem" }}
                >
                    {showError}
                </div>
            )}
        </>
    );
};

export default SelectBox;
