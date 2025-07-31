import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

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
    maxSize?: number; // Optional maximum file size in MB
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
    maxSize = 10.3, // Default max size: 10.3 MB
    errorMessage, // Prop for error message
    multiple = true,
    addClassLabel = "",
    addClassFile = "",
}: InputFormProperty) => {
    // Generate a unique id for each instance
    const inputIdRef = useRef(
        `file-input-${Math.random().toString(36).substr(2, 9)}`,
    );

    const [fileError, setFileError] = useState<string | null>(null); // Track error messages
    const [fileNames, setFileNames] = useState<string[]>([]);
    const [files, setFiles] = useState<File[]>([]);

    // Only sync value prop on mount or when value changes and local state is empty
    useEffect(() => {
        if (Array.isArray(value)) {
            if (typeof value[0] === "string") {
                if (fileNames.length === 0 && files.length === 0)
                    setFileNames(value as string[]);
            } else {
                if (files.length === 0 && fileNames.length === 0)
                    setFiles(value as File[]);
            }
        } else if (typeof value === "string") {
            // Attempt to parse JSON string to an array
            try {
                const parsedValue = JSON.parse(value) as string[];
                if (
                    Array.isArray(parsedValue) &&
                    typeof parsedValue[0] === "string"
                ) {
                    if (fileNames.length === 0 && files.length === 0)
                        setFileNames(parsedValue);
                }
            } catch (error) {
                console.error("Failed to parse value as JSON:", error);
            }
        }
        // Do not sync after user interaction
        // eslint-disable-next-line
    }, [value]);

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
            ? customAcceptedTypes || ".pdf,.jpg,.jpeg,.png"
            : acceptTypes === "excel"
            ? ".xlsx,.xls,.csv"
            : "";

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFilesArray = Array.from(e.target.files);
            let combinedFiles: File[] = [];

            if (multiple) {
                // Gabungkan file lama dan baru
                combinedFiles = [...files, ...newFilesArray];

                // Hindari duplikasi nama file (opsional)
                const uniqueFilesMap = new Map<string, File>();
                combinedFiles.forEach((file) => {
                    uniqueFilesMap.set(file.name, file);
                });
                combinedFiles = Array.from(uniqueFilesMap.values());
            } else {
                // Hanya ambil 1 file terakhir jika multiple = false
                combinedFiles = [newFilesArray[0]];
            }

            // Validasi semua file
            let error: string | null = null;
            for (const file of combinedFiles) {
                const fileType = file.type;
                const fileSizeMB = file.size / (1024 * 1024);

                if (acceptTypes === "image" && !fileType.startsWith("image/")) {
                    error = `Only image files are accepted!`;
                    break;
                }

                if (acceptTypes === "pdf" && fileType !== "application/pdf") {
                    error = `Only PDF files are accepted!`;
                    break;
                }

                if (acceptTypes === "both") {
                    const allowedTypes = [];
                    const defaultTypes = [
                        "application/pdf",
                        "image/jpeg",
                        "image/png",
                    ];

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

                    const typesToCheck = customAcceptedTypes
                        ? [...allowedTypes, ...defaultTypes]
                        : defaultTypes;

                    const valid = typesToCheck.some((type) => {
                        return (
                            fileType === type ||
                            (type.startsWith("image/") &&
                                fileType.startsWith("image/"))
                        );
                    });

                    if (!valid) {
                        error = `Only ${
                            customAcceptedTypes ?? "PDF, JPG, PNG"
                        } files are accepted!`;
                        break;
                    }
                }

                if (
                    acceptTypes === "excel" &&
                    ![
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                        "application/vnd.ms-excel",
                        "text/csv",
                    ].includes(fileType)
                ) {
                    error = `Only Excel files (xlsx, xls, csv) are accepted!`;
                    break;
                }

                if (fileSizeMB > maxSize) {
                    error = `File "${file.name}" exceeds the limit of ${maxSize} MB.`;
                    break;
                }
            }

            if (error) {
                setFileError(error);
                if (onChange) onChange(null);
            } else {
                setFileError(null);
                setFiles(combinedFiles);
                setFileNames(combinedFiles.map((file) => file.name));
                if (onChange) {
                    onChange(combinedFiles.length > 0 ? combinedFiles : null);
                }
            }

            e.target.value = ""; // Reset input value to allow re-uploading the same file
        }
    };

    const handleRemoveFile = (indexToRemove: number) => {
        const updatedFiles = [...files];
        const updatedNames = [...fileNames];
        updatedFiles.splice(indexToRemove, 1);
        updatedNames.splice(indexToRemove, 1);
        setFiles(updatedFiles);
        setFileNames(updatedNames);
        if (onChange) {
            onChange(updatedFiles.length > 0 ? updatedFiles : null);
        }
    };

    return (
        <div className={classNames("form-group mb-0", className)}>
            {label && (
                <label className={`text-primary-tjsl fs-8 ${addClassLabel}`}>
                    {label}
                    {required && <span style={{ color: "red" }}> *</span>}
                </label>
            )}

            <div
                className={classNames(
                    "custom-file-upload fs-9 d-flex flex-wrap align-items-center gap-2",
                    addClassFile,
                    { "is-invalid": !!fileError },
                )}
                style={{ padding: "0.5rem" }}
            >
                <label
                    htmlFor={inputIdRef.current}
                    className="file-label"
                    style={{ marginBottom: "0", marginRight: "0.5rem" }}
                >
                    Choose File
                    <input
                        type="file"
                        id={inputIdRef.current}
                        className="d-none"
                        onChange={handleChange}
                        accept={acceptedFormats}
                        readOnly={readOnly}
                        disabled={readOnly}
                        required={required}
                        multiple={multiple}
                    />
                </label>

                {/* List of selected files */}
                {fileNames && fileNames.length > 0 ? (
                    fileNames.map((name, index) => (
                        <span
                            key={index}
                            className="d-flex align-items-center ml-2 mr-2 mb-1"
                            style={{
                                background: "#E3EDFF",
                                borderRadius: 4,
                                padding: "2px 6px",
                            }}
                        >
                            <span
                                style={{
                                    color: "#00558D",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                {name}
                            </span>
                            <span
                                role="button"
                                style={{
                                    cursor: "pointer",
                                    marginLeft: 6,
                                    color: "#dc3545",
                                    fontWeight: "bold",
                                    fontSize: 16,
                                }}
                                onClick={() => handleRemoveFile(index)}
                            >
                                <svg
                                    width="12"
                                    height="13"
                                    viewBox="0 0 12 13"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M6.30538 10.1068L6.29987 10.1078L6.26437 10.1253L6.25437 10.1273L6.24738 10.1253L6.21187 10.1078C6.20654 10.1061 6.20254 10.1069 6.19987 10.1103L6.19788 10.1153L6.18937 10.3293L6.19187 10.3393L6.19688 10.3458L6.24887 10.3828L6.25637 10.3848L6.26237 10.3828L6.31437 10.3458L6.32037 10.3378L6.32237 10.3293L6.31387 10.1158C6.31254 10.1104 6.30971 10.1074 6.30538 10.1068ZM6.43787 10.0503L6.43138 10.0513L6.33887 10.0978L6.33387 10.1028L6.33238 10.1083L6.34137 10.3233L6.34387 10.3293L6.34788 10.3328L6.44837 10.3793C6.45471 10.3809 6.45954 10.3796 6.46287 10.3753L6.46487 10.3683L6.44788 10.0613C6.44621 10.0553 6.44287 10.0516 6.43787 10.0503ZM6.08037 10.0513C6.07817 10.0499 6.07554 10.0495 6.07302 10.05C6.07051 10.0506 6.06831 10.0521 6.06687 10.0543L6.06387 10.0613L6.04688 10.3683C6.04721 10.3743 6.05004 10.3783 6.05538 10.3803L6.06287 10.3793L6.16337 10.3328L6.16838 10.3288L6.17037 10.3233L6.17887 10.1083L6.17737 10.1023L6.17237 10.0973L6.08037 10.0513Z"
                                        fill="#E7242A"
                                    />
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M5.94121 6.13796L8.59271 8.78946C8.73341 8.93016 8.92423 9.0092 9.12321 9.0092C9.32218 9.0092 9.51301 8.93016 9.65371 8.78946C9.79441 8.64876 9.87345 8.45794 9.87345 8.25896C9.87345 8.05998 9.79441 7.86916 9.65371 7.72846L7.00121 5.07696L9.65321 2.42546C9.72284 2.35579 9.77807 2.27309 9.81574 2.18208C9.85342 2.09107 9.8728 1.99353 9.87277 1.89503C9.87275 1.79653 9.85332 1.699 9.81561 1.60801C9.77789 1.51702 9.72262 1.43434 9.65296 1.36471C9.58329 1.29508 9.50059 1.23985 9.40958 1.20217C9.31857 1.1645 9.22103 1.14512 9.12253 1.14515C9.02403 1.14517 8.9265 1.16459 8.83551 1.20231C8.74451 1.24002 8.66184 1.29529 8.59221 1.36496L5.94121 4.01646L3.28971 1.36496C3.22056 1.29329 3.13783 1.23612 3.04634 1.19677C2.95486 1.15742 2.85645 1.13669 2.75687 1.13577C2.65728 1.13486 2.55852 1.15379 2.46633 1.19146C2.37414 1.22913 2.29037 1.28478 2.21992 1.35516C2.14947 1.42555 2.09374 1.50926 2.05598 1.60141C2.01823 1.69357 1.99921 1.79232 2.00003 1.8919C2.00084 1.99149 2.02149 2.08991 2.06075 2.18143C2.10001 2.27295 2.15711 2.35574 2.22871 2.42496L4.88121 5.07696L2.22921 7.72896C2.15761 7.79818 2.10051 7.88096 2.06125 7.97249C2.02199 8.06401 2.00134 8.16243 2.00053 8.26201C1.99971 8.3616 2.01873 8.46035 2.05648 8.5525C2.09424 8.64466 2.14997 8.72837 2.22042 8.79876C2.29087 8.86914 2.37464 8.92479 2.46683 8.96246C2.55902 9.00013 2.65778 9.01906 2.75737 9.01815C2.85695 9.01723 2.95536 8.9965 3.04684 8.95715C3.13833 8.9178 3.22106 8.86062 3.29021 8.78896L5.94121 6.13796Z"
                                        fill="#E7242A"
                                    />
                                </svg>
                            </span>
                        </span>
                    ))
                ) : (
                    <span className="text-muted fs-9">
                        {placeholder ?? "No files chosen"}
                    </span>
                )}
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
