import classNames from "classnames";
import React, { useEffect, useState } from "react";

interface InputFormProperty {
    label: string;
    value?: string | number;
    placeholder?: string;
    className?: string; // Optional additional class
    onChange?: (file: File[] | null) => void; // Changed type to allow null
    readOnly?: boolean;
    required?: boolean; // Added required prop
    acceptTypes?: "pdf" | "image" | "both"; // Accept types (pdf, image, or both)
    maxSize?: number; // Optional maximum file size in bytes
    errorMessage?: string; // Prop for error message
}

const FileInputForms = ({
    label,
    value,
    placeholder,
    onChange,
    readOnly,
    className,
    required,
    acceptTypes = "both",
    maxSize = 200, // Default max size: no limit
    errorMessage, // Prop for error message
}: InputFormProperty) => {
    const [fileError, setFileError] = useState<string | null>(null); // Track error messages

    // Whenever errorMessage prop changes, update local state
    useEffect(() => {
        setFileError(errorMessage || null);
    }, [errorMessage]);

    // Determine file types based on the accepted type prop
    const acceptedFormats =
        acceptTypes === "pdf"
            ? ".pdf"
            : acceptTypes === "image"
            ? ".jpg,.jpeg,.png"
            : acceptTypes === "both"
            ? ".pdf,.jpg,.jpeg,.png"
            : "";
    // ? "image/*"
    // : ".pdf,image/*";

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange && e.target.files) {
            const files = Array.from(e.target.files); // Convert FileList to array

            // Clear Previous data
            onChange(null);

            // Validate files
            let error: string | null = null;
            for (const file of files) {
                // Check file type
                if (
                    acceptTypes === "image" &&
                    !file.type.startsWith("image/")
                ) {
                    error = `Only images files accepted!`;
                    break;
                }

                if (acceptTypes == "pdf" && file.type != "application/pdf") {
                    error = `Only pdf files accepted!`;
                    break;
                }
                if (
                    acceptTypes === "both" &&
                    file.type !== "application/pdf" &&
                    !["image/jpeg", "image/png"].includes(file.type)
                ) {
                    error = `Only PDF, JPG, and PNG files are accepted!`;
                    break;
                }

                const convertFileSize = file.size / (1024 * 1024); // into MB

                // Check file size
                if (convertFileSize > maxSize) {
                    error = `File size exceeds the limit of ${(
                        maxSize /
                        (1024 * 1024)
                    ).toFixed(2)} MB.`;
                    break;
                }
            }

            console.log(files);

            // Set error message or clear error
            setFileError(error);

            // Call onChange if files are valid
            if (!error) {
                onChange(files.length > 0 ? files : null);
            }
        }
    };

    return (
        <div className={classNames("form-group", className)}>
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
                accept={acceptedFormats} // Dynamically set accepted file types
                onChange={handleChange}
                readOnly={readOnly}
                disabled={readOnly}
                required={required}
                multiple
            />
            {placeholder && (
                <small className="form-text text-muted">{placeholder}</small>
            )}
            {fileError && <small className="text-danger">{fileError}</small>}
        </div>
    );
};

export default FileInputForms;
