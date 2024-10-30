import classNames from "classnames";
import React, { useState } from "react";

interface InputFormProperty {
    label: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    onChange?: (file: File[] | null) => void; // Changed type to allow null
    readOnly?: boolean;
    required?: boolean; // Added required prop
}

const FileInputForms = ({
    label,
    value,
    placeholder,
    onChange,
    readOnly,
    className,
    required,
}: InputFormProperty) => {
    const [fileError, setFileError] = React.useState<boolean>(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange && e.target.files) {
            const files = Array.from(e.target.files); // Convert FileList to array
            onChange(files.length > 0 ? files : null);

            // Validate file input if required
            if (required && files.length === 0) {
                setFileError(true);
            } else {
                setFileError(false);
            }
        }
    };

    return (
        <div className={`form-group ${className}`}>
            <label>
                <strong>
                    {label}
                    {required && <span className="text-danger">*</span>}
                </strong>
            </label>
            <input
                type="file"
                name="file-input"
                className="form-control-file"
                accept=".pdf,image/*" // Accepts PDF and image files
                onChange={handleChange}
                readOnly={readOnly} // Prevents changes if readOnly
                disabled={readOnly} // Disables input if readOnly
                required={required} // Adds required attribute to input
                multiple
            />
            {placeholder && (
                <small className="form-text text-muted">{placeholder}</small>
            )}
            {fileError && (
                <small className="text-danger">This field is required.</small>
            )}
        </div>
    );
};

export default FileInputForms;
