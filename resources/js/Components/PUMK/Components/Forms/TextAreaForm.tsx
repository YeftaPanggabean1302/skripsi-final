import React from "react";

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
    required,
}: TextAreaProps) => {
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    return (
        <div className="form-group">
            <label htmlFor={name}>
                <strong>{label}</strong>
            </label>
            <textarea
                className={`form-control ${addClass}`}
                rows={3}
                placeholder={placeholder}
                value={value}
                onChange={handleChange}
                readOnly={readOnly}
                name={name}
                id={name} // Added id for accessibility
                required={required}
            />
        </div>
    );
};

export default TextAreaForm;
