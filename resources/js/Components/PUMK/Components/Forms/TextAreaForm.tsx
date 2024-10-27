import React from "react";

interface TextAreaProps {
    label: string;
    addClass?: string;
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
    readOnly?: boolean;
}

const TextAreaForm = ({
    label,
    addClass = "",
    placeholder = "",
    value = "",
    onChange,
    readOnly,
}: TextAreaProps) => {
    return (
        <>
            <div className="form-group">
                <label>
                    <strong>{label}</strong>
                </label>
                <textarea
                    className={` form-control ${addClass}`}
                    rows={3}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    readOnly={readOnly}
                ></textarea>
            </div>
        </>
    );
};

export default TextAreaForm;
