import classNames from "classnames";
import React from "react";

interface InputFormProperty {
    label: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    type?: string;
    onChange?: (value: string | number) => void;
    readOnly?: boolean;
}

const InputForm = ({
    label,
    type = "text",
    onChange,
    className = "",
    value,
    placeholder = "",
    readOnly = false,
}: InputFormProperty) => {
    return (
        <>
            <div className="form-group">
                <label>
                    <strong>{label}</strong>
                </label>
                <input
                    type={type}
                    className={`form-control ${className}`}
                    value={value}
                    onChange={(e) =>
                        onChange(
                            type == "number" ? +e.target.value : e.target.value,
                        )
                    }
                    placeholder={placeholder}
                    readOnly={readOnly}
                />
            </div>
        </>
    );
};

export default InputForm;
