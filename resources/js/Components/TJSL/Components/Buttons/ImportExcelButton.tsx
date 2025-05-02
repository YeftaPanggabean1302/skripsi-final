import React, { useState } from "react";
import axios from "axios";
import Table from "../TableAno/MitraBinaan/Table";
import Modal from "../Modal/Modal";
import FileInputForms from "../Forms/FileInputForms";
import { SubmitButton } from "./SubmitButton";
import Swal from "sweetalert2";

interface FormState {
    upload_file: File[] | null;
}

const ImportExcelButton = ({ importUrl, onSuccess = (imported) => {} }) => {
    const [file, setFile] = useState(null);
    const [data, setData] = useState([]);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);

    const [formState, setFormState] = useState<FormState>({
        upload_file: null,
    });

    const handleFileChange = async (selectedFiles: File[] | null) => {
        setFile(selectedFiles[0]);
    };

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await axios.post(importUrl, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setData(response.data.data);
            setError("");
            onSuccess(response.data.data);
            setShowModal(false); // Close the modal after successful upload
        } catch (err) {
            setError("Data tidak sesuai dengan template");
            Swal.fire({
                title: "Data tidak sesuai dengan template",
                imageUrl: "/images/alert/alert-delete.svg",
                imageWidth: 195,
                imageHeight: 195,
                confirmButtonColor: "#0096F2",
                showConfirmButton: true, // Remove the confirmation button
                allowOutsideClick: false, // Disable closing by clicking outside
                allowEscapeKey: false, // Disable closing with the ESC key
                confirmButtonText: "Kembali",
                customClass: {
                    confirmButton: "border-radius-pumk fs-8",
                    title: "fw-bolder fs-5",
                },
            });
        }
    };

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    return (
        <div>
            <button
                type="button"
                className="btn btn-outline-primary-pumk"
                style={{
                    margin: "0.3em",
                    borderRadius: "8px",
                    fontSize: "14px",
                    padding: "0.56em",
                }}
                onClick={handleShowModal}
            >
                <svg
                    width="14"
                    height="18"
                    viewBox="0 0 14 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M1.16406 9V5.595C1.16411 5.374 1.25194 5.16208 1.40823 5.00583L4.6699 1.74417C4.82614 1.58788 5.03807 1.50005 5.25906 1.5H11.9974C12.2184 1.5 12.4304 1.5878 12.5867 1.74408C12.7429 1.90036 12.8307 2.11232 12.8307 2.33333V15.6667C12.8307 15.8877 12.7429 16.0996 12.5867 16.2559C12.4304 16.4122 12.2184 16.5 11.9974 16.5H1.9974C1.77638 16.5 1.56442 16.4122 1.40814 16.2559C1.25186 16.0996 1.16406 15.8877 1.16406 15.6667V12.3333M5.33073 1.5V4.83333C5.33073 5.05435 5.24293 5.26631 5.08665 5.42259C4.93037 5.57887 4.71841 5.66667 4.4974 5.66667H1.16406M1.16406 10.6667H8.66406M8.66406 10.6667L6.9974 9M8.66406 10.6667L6.9974 12.3333"
                        stroke="#016A4B"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>{" "}
                Import Data
            </button>

            <Modal
                title={"Upload Data Mitra Binaan"}
                isOpen={showModal}
                onClose={handleCloseModal}
                addClass="modal-dialog-centered"
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <FileInputForms
                        label="Upload File"
                        placeholder={"Masukkan file"}
                        onChange={handleFileChange}
                        acceptTypes={"excel"}
                        required={true}
                        errorMessage={error}
                        addClassLabel="text-primary-pumk fs-8 mt-2"
                        addClassFile="fs-9"
                        multiple={false}
                    />
                    <div className="dropdown-divider"></div>
                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group text-right">
                                <button
                                    type="button"
                                    className={`btn btn-primary-pumk fs-8`}
                                    onClick={handleUpload}
                                    // disabled={isSubmitting}
                                    style={{
                                        borderRadius: "8px",
                                        minWidth: "120px",
                                        minHeight: "40px",
                                    }}
                                >
                                    Simpan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ImportExcelButton;
