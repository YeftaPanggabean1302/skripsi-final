import classNames from "classnames";
import React, { useEffect, useState } from "react";

interface InputFormProperty {
    label: string;
    value?: File[] | string[]; // Can accept both File[] or string[]
    placeholder?: string;
    className?: string;
    onChange?: (file: File[] | null) => void;
    readOnly?: boolean;
    required?: boolean;
    acceptTypes?: "pdf" | "image" | "both";
    maxSize?: number;
    errorMessage?: string;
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
    maxSize = 200,
    errorMessage,
}: InputFormProperty) => {
    const [fileError, setFileError] = useState<string | null>(null);
    const [files, setFiles] = useState<File[]>([]); // Explicitly typed as File[]
    const [fileNames, setFileNames] = useState<string[]>([]); // Explicitly typed as string[]

    // Handle value changes (for when files are passed as string[] or File[])
    useEffect(() => {
        if (Array.isArray(value)) {
            if (typeof value[0] === "string") {
                // If value is a string array (file names), set fileNames state
                setFileNames(value as string[]);
                setFiles([]); // Clear File[] state
            } else {
                // If value is File[], update with actual File objects
                setFiles(value as File[]);
                setFileNames([]); // Clear file names state
            }
        }
    }, [value]);

    // Handle file type validation
    const acceptedFormats =
        acceptTypes === "pdf"
            ? ".pdf"
            : acceptTypes === "image"
            ? ".jpg,.jpeg,.png"
            : acceptTypes === "both"
            ? ".pdf,.jpg,.jpeg,.png"
            : "";

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange && e.target.files) {
            const selectedFiles = Array.from(e.target.files); // Ensure the files are properly typed as File[]
            setFiles(selectedFiles); // Update File[] state

            let error: string | null = null;
            for (const file of selectedFiles) {
                if (
                    acceptTypes === "image" &&
                    !file.type.startsWith("image/")
                ) {
                    error = `Only image files are accepted!`;
                    break;
                }
                if (acceptTypes === "pdf" && file.type !== "application/pdf") {
                    error = `Only PDF files are accepted!`;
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

                const fileSizeInMB = file.size / (1024 * 1024); // Convert to MB
                if (fileSizeInMB > maxSize) {
                    error = `File size exceeds ${maxSize}MB`;
                    break;
                }
            }

            setFileError(error);

            if (!error) {
                onChange(selectedFiles.length > 0 ? selectedFiles : null);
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
                className="form-control-file"
                accept={acceptedFormats}
                onChange={handleChange}
                readOnly={readOnly}
                disabled={readOnly}
                required={required}
                multiple
            />
            {placeholder && <small className="form-text text-muted">{placeholder}</small>}

            {/* Display file names if the value is a string array */}
            {fileNames.length > 0 && (
                <div className="mt-2">
                    <strong>Existing files:</strong>
                    <ul>
                        {fileNames.map((fileName, index) => (
                            <li key={index}>{fileName}</li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Display file names if files are File objects */}
            {files.length > 0 && (
                <div className="mt-2">
                    <strong>Uploaded files:</strong>
                    <ul>
                        {files.map((file, index) => (
                            <li key={index}>{file.name}</li>
                        ))}
                    </ul>
                </div>
            )}

            {fileError && <small className="text-danger">{fileError}</small>}
        </div>
    );
};

export default FileInputForms;
