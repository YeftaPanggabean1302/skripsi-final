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
    multiple?: boolean;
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
    multiple = true,
}: InputFormProperty) => {
    const [fileError, setFileError] = useState<string | null>(null);
    const [files, setFiles] = useState<File[]>([]);
    const [fileNames, setFileNames] = useState<string[]>([]);

    useEffect(() => {
        if (Array.isArray(value)) {
            if (typeof value[0] === "string") {
                setFileNames(value as string[]);
                setFiles([]);
            } else {
                setFiles(value as File[]);
                setFileNames([]);
            }
        } else if (typeof value === "string") {
            // Attempt to parse JSON string to an array
            try {
                const parsedValue = JSON.parse(value) as string[];
                if (
                    Array.isArray(parsedValue) &&
                    typeof parsedValue[0] === "string"
                ) {
                    setFileNames(parsedValue);
                    setFiles([]);
                }
            } catch (error) {
                console.error("Failed to parse value as JSON:", error);
            }
        }
    }, [value]);

    const acceptedFormats =
        acceptTypes === "pdf"
            ? ".pdf"
            : acceptTypes === "image"
            ? ".jpg,.jpeg,.png"
            : ".pdf,.jpg,.jpeg,.png";

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange && e.target.files) {
            const selectedFiles = Array.from(e.target.files);
            setFiles(selectedFiles);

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

                const fileSizeInMB = file.size / (1024 * 1024);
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
                multiple={multiple}
            />
            {placeholder && (
                <small className="form-text text-muted">{placeholder}</small>
            )}

            {/* Display file names from the server with labels */}
            {fileNames.length > 0 && (
                <div className="mt-2">
                    <strong>Existing Files:</strong>
                    <div>
                        {fileNames.map((fileName, index) => (
                            <p key={index}>{fileName}</p>
                        ))}
                    </div>
                </div>
            )}

            {/* Display file names for newly uploaded files */}
            {files.length > 0 && (
                <div className="mt-2">
                    <strong>Uploaded Files:</strong>
                    <div>
                        {files.map((file, index) => (
                            <p key={index}>{file.name}</p>
                        ))}
                    </div>
                </div>
            )}

            {fileError && <small className="text-danger">{fileError}</small>}
        </div>
    );
};

export default FileInputForms;
