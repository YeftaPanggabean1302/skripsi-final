import classNames from "classnames";
import React, { useEffect, useState } from "react";

interface InputFormProperty {
    label: string;
    value?: File[] | string[];
    placeholder?: string;
    className?: string; // Optional additional class
    onChange?: (file: File[] | null) => void; // Changed type to allow null
    readOnly?: boolean;
    required?: boolean; // Added required prop
    acceptTypes?: "pdf" | "image" | "both" | "excel"; // Accept types (pdf, image, or both)
    customAcceptedTypes?: string; // New prop for custom file extensions when using "both"
    maxSize?: number; // Optional maximum file size in bytes
    errorMessage?: string; // Prop for error message
    multiple?: boolean;
    addClassLabel?: string;
    addClassFile?: string;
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
    customAcceptedTypes,
    maxSize = 10.3, // Default max size: no limit
    errorMessage, // Prop for error message
    multiple = true,
    addClassLabel = "",
    addClassFile = "",
}: InputFormProperty) => {
    const [fileError, setFileError] = useState<string | null>(null); // Track error messages
    const [fileNames, setFileNames] = useState([]);
    const [files, setFiles] = useState<File[]>([]);

    // Whenever errorMessage prop changes, update local state
    useEffect(() => {
        setFileError(errorMessage || null);
    }, [errorMessage]);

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

    // Determine file types based on the accepted type prop
    const acceptedFormats =
        acceptTypes === "pdf"
            ? ".pdf"
            : acceptTypes === "image"
            ? ".jpg,.jpeg,.png"
            : acceptTypes === "both"
            ? customAcceptedTypes || ".pdf,.jpg,.jpeg,.png"
            : acceptTypes === "excel"
            ? ".xlsx,.xls,.csv"
            : "";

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

                if (acceptTypes === "both") {
                    // For "both" type with custom extensions, we need more flexible validation
                    const allowedTypes = [];

                    // Always check for PDF and images in "both" mode
                    const defaultTypes = [
                        "application/pdf",
                        "image/jpeg",
                        "image/png",
                    ];

                    console.log(customAcceptedTypes.includes(".xlsx"));

                    // If customAcceptedTypes includes excel extensions, add Excel MIME types
                    if (
                        customAcceptedTypes?.includes(".xlsx") ||
                        customAcceptedTypes?.includes(".xls") ||
                        customAcceptedTypes?.includes(".csv")
                    ) {
                        allowedTypes.push(
                            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                            "application/vnd.ms-excel",
                            "text/csv",
                        );
                    }

                    // Merge with default types if no custom types
                    const typesToCheck = customAcceptedTypes
                        ? [...allowedTypes, ...defaultTypes]
                        : defaultTypes;

                    if (
                        !typesToCheck.some(
                            (type) =>
                                file.type === type ||
                                (type.startsWith("image/") &&
                                    file.type.startsWith("image/")),
                        )
                    ) {
                        error = customAcceptedTypes
                            ? `Only ${customAcceptedTypes
                                  .replace(/\./g, "")
                                  .toUpperCase()} files are accepted!`
                            : `Only PDF, JPG, and PNG files are accepted!`;
                        break;
                    }
                }

                if (
                    acceptTypes == "excel" &&
                    ![
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                        "application/vnd.ms-excel",
                        "text/csv",
                    ].includes(file.type)
                ) {
                    error = `Only xlsx, xls, and csv files accepted!`;
                    break;
                }

                const convertFileSize = file.size / (1024 * 1024); // into MB

                // Check file size
                if (convertFileSize > maxSize) {
                    error = `File size exceeds the limit of ${maxSize} MB.`;
                    break;
                }
            }

            // Set error message or clear error
            setFileError(error);

            // Call onChange if files are valid
            if (!error) {
                if (files && files.length > 0) {
                    // Explicitly type the files as File[]
                    const fileNamesArray = Array.from(files).map(
                        (file: File) => file.name,
                    );
                    setFileNames(fileNamesArray);
                } else {
                    setFileNames([]);
                }
                onChange(files.length > 0 ? files : null);
            }
        }
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files && files.length > 0) {
            // Explicitly type the files as File[]
            const fileNamesArray = Array.from(files).map(
                (file: File) => file.name,
            );
            setFileNames(fileNamesArray);
        } else {
            setFileNames([]);
        }
    };

    return (
        <div className={classNames("form-group mb-0", className)}>
            {label && (
                <label className={`text-primary-pumk fs-8 ${addClassLabel}`}>
                    <span>{label}</span>
                    {required && <span style={{ color: "red" }}> *</span>}{" "}
                    {/* Indicate required field */}
                </label>
            )}
            <div
                className={`form-control custom-file-upload fs-9 ${addClassFile} ${
                    fileError ? "is-invalid" : ""
                }`}
            >
                <input
                    type="file"
                    id="file-input"
                    className="file-input"
                    onChange={handleChange}
                    accept={acceptedFormats}
                    readOnly={readOnly}
                    disabled={readOnly}
                    required={required}
                    multiple={multiple}
                />
                <label htmlFor="file-input" className="file-label">
                    Choose File
                </label>
                <span className="file-names">
                    {fileNames.length > 0 ? (
                        fileNames.map((name, index) => (
                            <span key={index} className="file-name">
                                {name};{" "}
                            </span>
                        ))
                    ) : (
                        <span className="file-name">
                            {placeholder ?? "No files choosen"}
                        </span>
                    )}
                </span>
            </div>
            {fileError && (
                <small
                    className="text-danger fs-10"
                    style={{ display: "block" }}
                >
                    {fileError}
                </small>
            )}
        </div>
    );
};

export default FileInputForms;
