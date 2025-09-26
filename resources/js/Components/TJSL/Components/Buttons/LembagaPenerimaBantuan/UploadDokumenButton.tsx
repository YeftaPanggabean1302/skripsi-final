import React, { useState } from "react";
import axios from "axios";

import Swal from "sweetalert2";
import Modal from "../../Modal/Modal";
import DragnDropFileInputForm from "../../Forms/DragnDropFileInputForm";

interface UploadDokumenButtonProps {
    uploadUrl: string;
    addClass?: string;
    onSuccess?: (imported: any) => void;
    acceptTypes?: string[]; // e.g. ['pdf', 'png', 'jpg']
}

const defaultAcceptTypes = ["pdf", "png", "jpg"];

const mimeMap: { [key: string]: string[] } = {
    pdf: ["application/pdf"],
    png: ["image/png"],
    jpg: ["image/jpeg", "image/jpg"],
};

const UploadDokumenButton: React.FC<UploadDokumenButtonProps> = ({
    uploadUrl,
    addClass = "",
    onSuccess = () => { },
    acceptTypes = defaultAcceptTypes,
}) => {
    const [file, setFile] = useState<File[] | null>(null);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [isUploading, setIsUploading] = useState(false); // add upload loading state

    // Build allowed mime types from acceptTypes
    const allowedMimeTypes = acceptTypes
        .flatMap((type) => mimeMap[type] || [])
        .filter(Boolean);

    const handleFileChange = (selectedFiles: File[] | null) => {
        setError("");
        if (selectedFiles && selectedFiles.length > 0) {
            const invalidFiles = selectedFiles.filter(
                (f) => !allowedMimeTypes.includes(f.type),
            );
            if (invalidFiles.length > 0) {
                setFile(null);
                setError(`Hanya file ${acceptTypes.join(", ")} yang diterima!`);
                return;
            }
            setFile(selectedFiles);
        } else {
            setFile([]);
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setError("Belum memilih file");
            return;
        }

        const formData = new FormData();
        if (file && file.length > 0) {
            // If only one file is allowed, use "file" as the key; otherwise, use "files[]"
            if (file.length === 1) {
                formData.append("files[]", file[0]);
            } else {
                file.forEach((f) => {
                    formData.append("files[]", f);
                });
            }
        }

        try {
            setIsUploading(true);
            const response = await axios.post(uploadUrl, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setError("");
            onSuccess(response.data); // Pass the response data as argument
            setShowModal(false); // Close the modal after successful upload
            Swal.fire({
                icon: "success",
                title: "Upload Berhasil",
                text: "File berhasil diupload.",
                showConfirmButton: false,
                timer: 1500,
            });
        } catch (err) {
            setError("Gagal mengupload file");
            console.error(err);
            Swal.fire({
                icon: "error",
                title: "Upload Gagal",
                text: "Gagal mengupload file. Silakan coba lagi.",
            });
        } finally {
            setIsUploading(false);
        }
    };

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => {
        setShowModal(false);
        setError(""); // Reset error when modal is closed
    };

    return (
        <div>
            <button
                type="button"
                className={`btn btn-info p-2 ${addClass}`}
                style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    background: "#007BC8",
                }}
                onClick={handleShowModal}
            >
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M2 16.0008C1.45 16.0008 0.979333 15.8051 0.588 15.4138C0.196666 15.0225 0.000666667 14.5515 0 14.0008V12.0008C0 11.7175 0.0960001 11.4801 0.288 11.2888C0.48 11.0975 0.717333 11.0015 1 11.0008C1.28267 11.0001 1.52033 11.0961 1.713 11.2888C1.90567 11.4815 2.00133 11.7188 2 12.0008V14.0008H14V12.0008C14 11.7175 14.096 11.4801 14.288 11.2888C14.48 11.0975 14.7173 11.0015 15 11.0008C15.2827 11.0001 15.5203 11.0961 15.713 11.2888C15.9057 11.4815 16.0013 11.7188 16 12.0008V14.0008C16 14.5508 15.8043 15.0218 15.413 15.4138C15.0217 15.8058 14.5507 16.0015 14 16.0008H2ZM7 3.8508L5.125 5.7258C4.925 5.9258 4.68767 6.0218 4.413 6.0138C4.13833 6.0058 3.90067 5.90146 3.7 5.7008C3.51667 5.5008 3.42067 5.26746 3.412 5.0008C3.40333 4.73413 3.49933 4.5008 3.7 4.3008L7.3 0.700796C7.4 0.600796 7.50833 0.53013 7.625 0.488796C7.74167 0.447463 7.86667 0.426463 8 0.425797C8.13333 0.42513 8.25833 0.44613 8.375 0.488796C8.49167 0.531463 8.6 0.60213 8.7 0.700796L12.3 4.3008C12.5 4.5008 12.596 4.73413 12.588 5.0008C12.58 5.26746 12.484 5.5008 12.3 5.7008C12.1 5.9008 11.8627 6.00513 11.588 6.0138C11.3133 6.02246 11.0757 5.92646 10.875 5.7258L9 3.8508V11.0008C9 11.2841 8.904 11.5218 8.712 11.7138C8.52 11.9058 8.28267 12.0015 8 12.0008C7.71733 12.0001 7.48 11.9041 7.288 11.7128C7.096 11.5215 7 11.2841 7 11.0008V3.8508Z"
                        fill="white"
                    />
                </svg>{" "}
                Update Dokumen
            </button>

            <Modal
                title={"Upload Dokumen"}
                isOpen={showModal}
                // Prevent closing modal while uploading
                onClose={isUploading ? () => { } : handleCloseModal}
                addClassTitle="text-primary-tjsl"
                addClass="modal-dialog-centered"
            >
                {/* spinner keyframes for local animated spinner */}
                <style>{`
                    @keyframes cp-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                `}</style>

                <div
                    tabIndex={0}
                    aria-busy={isUploading}
                    style={{
                        maxHeight: "70vh",
                        overflowY: "hidden",
                        overflowX: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        transition: "overflow 0.2s",
                        // disable pointer events while uploading so nothing is clickable
                        pointerEvents: isUploading ? "none" : "auto",
                        opacity: isUploading ? 0.7 : 1,
                    }}
                    onMouseEnter={(e) => {
                        (e.currentTarget as HTMLDivElement).style.overflowY =
                            "auto";
                    }}
                    onMouseLeave={(e) => {
                        (e.currentTarget as HTMLDivElement).style.overflowY =
                            "hidden";
                    }}
                    onFocus={(e) => {
                        (e.currentTarget as HTMLDivElement).style.overflowY =
                            "auto";
                    }}
                    onBlur={(e) => {
                        (e.currentTarget as HTMLDivElement).style.overflowY =
                            "hidden";
                    }}
                >
                    <DragnDropFileInputForm
                        onChange={handleFileChange}
                        acceptTypes={acceptTypes}
                        multiple={true}
                        maxSizeMB={100}
                        required={true}
                    />
                    {error && (
                        <div
                            className="mt-2"
                            style={{
                                background: "#FBEAEA",
                                color: "#E2574C",
                                borderRadius: "8px",
                                padding: "8px 16px",
                                fontSize: "14px",
                                border: "1px solid #E2574C",
                                marginBottom: "8px",
                                fontWeight: 500,
                            }}
                        >
                            {error}
                        </div>
                    )}
                    <div className="dropdown-divider"></div>
                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group text-right">
                                <button
                                    type="button"
                                    className="btn btn-danger fs-8 mr-2"
                                    onClick={handleCloseModal}
                                    style={{
                                        borderRadius: "8px",
                                        minWidth: "120px",
                                        minHeight: "40px",
                                    }}
                                    disabled={isUploading}
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    className={`btn btn-primary-tjsl fs-8`}
                                    onClick={handleUpload}
                                    style={{
                                        borderRadius: "8px",
                                        minWidth: "120px",
                                        minHeight: "40px",
                                    }}
                                    disabled={!file || file.length === 0 || isUploading}
                                >
                                    {isUploading ? (
                                        <>
                                            <span
                                                role="status"
                                                aria-hidden="true"
                                                style={{
                                                    display: "inline-block",
                                                    width: 16,
                                                    height: 16,
                                                    border: "2px solid rgba(255,255,255,0.3)",
                                                    borderTopColor: "#ffffff",
                                                    borderRadius: "50%",
                                                    marginRight: 8,
                                                    animation: "cp-spin 0.8s linear infinite",
                                                }}
                                            />
                                            Mengirim...
                                        </>
                                    ) : (
                                        "Kirim"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default UploadDokumenButton;
