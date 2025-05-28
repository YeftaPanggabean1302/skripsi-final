import React, { useState, useRef } from "react";

interface DragnDropFileInputFormProps {
    onChange?: (files: File[] | null) => void;
    acceptTypes?: string[];
    maxSizeMB?: number;
    multiple?: boolean;
    required?: boolean;
}
const DragnDropFileInputForm: React.FC<DragnDropFileInputFormProps> = ({
    onChange,
    acceptTypes = ["pdf", "png", "jpg"],
    maxSizeMB = 100,
    multiple = true,
    required = false,
}) => {
    const [files, setFiles] = useState<File[]>([]);
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const validateFiles = (selected: File[]) => {
        const maxSizeBytes = maxSizeMB * 1024 * 1024;
        const validFiles = selected.filter((file) => file.size <= maxSizeBytes);
        if (validFiles.length < selected.length) {
            setError(
                `Beberapa file melebihi ukuran maksimal ${maxSizeMB} MB dan tidak bisa diupload.`,
            );
        } else {
            setError(null);
        }
        return validFiles;
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setError(null);
        const selected = e.target.files ? Array.from(e.target.files) : [];
        const validFiles = validateFiles(selected);
        setFiles(validFiles);
        onChange && onChange(validFiles.length ? validFiles : null);
    };

    const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
        setError(null);
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const droppedFiles = Array.from(e.dataTransfer.files);
            const validFiles = validateFiles(droppedFiles);
            setFiles(validFiles);
            onChange && onChange(validFiles.length ? validFiles : null);
        }
    };

    const handleRemoveFile = (index: number) => {
        const newFiles = files.filter((_, i) => i !== index);
        setFiles(newFiles);
        onChange && onChange(newFiles.length ? newFiles : null);
        if (newFiles.length === 0 && inputRef.current)
            inputRef.current.value = "";
    };

    const acceptString = acceptTypes.map((t) => "." + t).join(",");

    return (
        <div>
            <div
                className={`p-4 mb-3 text-center position-relative ${
                    dragActive ? "border-primary" : "border-secondary"
                }`}
                style={{
                    minHeight: "160px",
                    background: "#FAFAFA",
                    cursor: "pointer",
                    borderRadius: "8px",
                    border: "1px dashed",
                }}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => inputRef.current && inputRef.current.click()}
            >
                <input
                    ref={inputRef}
                    type="file"
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                    accept={acceptString}
                    multiple={multiple}
                />
                <div className="d-flex flex-column align-items-center justify-content-center h-100">
                    {/* ...SVG and text... */}
                    <div>
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M2 16.0008C1.45 16.0008 0.979333 15.8051 0.588 15.4138C0.196666 15.0225 0.000666667 14.5515 0 14.0008V12.0008C0 11.7175 0.0960001 11.4801 0.288 11.2888C0.48 11.0975 0.717333 11.0015 1 11.0008C1.28267 11.0001 1.52033 11.0961 1.713 11.2888C1.90567 11.4815 2.00133 11.7188 2 12.0008V14.0008H14V12.0008C14 11.7175 14.096 11.4801 14.288 11.2888C14.48 11.0975 14.7173 11.0015 15 11.0008C15.2827 11.0001 15.5203 11.0961 15.713 11.2888C15.9057 11.4815 16.0013 11.7188 16 12.0008V14.0008C16 14.5508 15.8043 15.0218 15.413 15.4138C15.0217 15.8058 14.5507 16.0015 14 16.0008H2ZM7 3.8508L5.125 5.7258C4.925 5.9258 4.68767 6.0218 4.413 6.0138C4.13833 6.0058 3.90067 5.90146 3.7 5.7008C3.51667 5.5008 3.42067 5.26746 3.412 5.0008C3.40333 4.73413 3.49933 4.5008 3.7 4.3008L7.3 0.700796C7.4 0.600796 7.50833 0.53013 7.625 0.488796C7.74167 0.447463 7.86667 0.426463 8 0.425797C8.13333 0.42513 8.25833 0.44613 8.375 0.488796C8.49167 0.531463 8.6 0.60213 8.7 0.700796L12.3 4.3008C12.5 4.5008 12.596 4.73413 12.588 5.0008C12.58 5.26746 12.484 5.5008 12.3 5.7008C12.1 5.9008 11.8627 6.00513 11.588 6.0138C11.3133 6.02246 11.0757 5.92646 10.875 5.7258L9 3.8508V11.0008C9 11.2841 8.904 11.5218 8.712 11.7138C8.52 11.9058 8.28267 12.0015 8 12.0008C7.71733 12.0001 7.48 11.9041 7.288 11.7128C7.096 11.5215 7 11.2841 7 11.0008V3.8508Z"
                                fill="#5D5E61"
                            />
                        </svg>
                    </div>
                    <div className="mt-2">
                        <span
                            className="fw-bold text-primary"
                            style={{ cursor: "pointer" }}
                        >
                            Pilih file
                        </span>{" "}
                        untuk upload dokumen
                    </div>
                    <div className="text-muted small mt-1">
                        Hanya dapat mengupload jenis file{" "}
                        {acceptTypes.map((t) => t.toUpperCase()).join(", ")}
                    </div>
                </div>
            </div>
            <div className="bottom-0 end-0 p-2 text-secondary small">
                Ukuran File Maksimal : {maxSizeMB} MB
                {error && (
                    <div className="alert alert-danger py-2 small">{error}</div>
                )}
                {/* Required validation */}
                {/* {required && files.length === 0 && (
                    <div className="alert alert-danger py-2 small">
                        Dokumen dibutuhkan.
                    </div>
                )} */}
                {files.length > 0 && (
                    <div>
                        {files.map((file, idx) => (
                            <div
                                key={idx}
                                className="d-flex align-items-center p-3 mb-2"
                                style={{
                                    border: "1px solid #E6F4FF",
                                    backgroundColor: "#E9F1FF",
                                    borderRadius: "8px",
                                }}
                            >
                                <div
                                    className="p-2 mr-2"
                                    style={{
                                        borderRadius: "8px",
                                        backgroundColor: "#FFFFFF",
                                    }}
                                >
                                    <svg
                                        width="16"
                                        height="20"
                                        viewBox="0 0 16 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M9 7V1.5L14.5 7M2 0C0.89 0 0 0.89 0 2V18C0 18.5304 0.210714 19.0391 0.585786 19.4142C0.960859 19.7893 1.46957 20 2 20H14C14.5304 20 15.0391 19.7893 15.4142 19.4142C15.7893 19.0391 16 18.5304 16 18V6L10 0H2Z"
                                            fill="#5D5E61"
                                        />
                                    </svg>
                                </div>
                                <div className="flex-grow-1">
                                    <div className="fw-medium">{file.name}</div>
                                    <div className="text-muted small">
                                        Ukuran File :{" "}
                                        {(file.size / 1024 / 1024).toFixed(2)}{" "}
                                        MB
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-link text-danger fs-5 p-0 ms-2"
                                    title="Hapus file"
                                    onClick={() => handleRemoveFile(idx)}
                                    style={{ textDecoration: "none" }}
                                >
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DragnDropFileInputForm;
