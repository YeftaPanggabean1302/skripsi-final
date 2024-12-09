import { toCurrency } from "@/Utils/utils";
import React, { useEffect, useState } from "react";
import { SubmitButton } from "../Buttons/SubmitButton";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import InputForm from "../Forms/InputForms";
import FileInputForms from "../Forms/FileInputForms";

interface ModalTableProps {
    data: any;
    title: string;
    isOpen: boolean;
    // toCurrencyColumn,
    onClose: () => void;
    // data?: {
    //   id_jadwal_angsuran: string;
    //   id_kartu_angsuran: string;
    // }[];
}

interface FormState {
    id_jadwal_angsuran: string;
    id_kartu_angsuran: string;
    tanggal_bayar: string;
    upload_bukti_bayar: File[] | null;
}

const UploadModal: React.FC<ModalTableProps> = ({
    title,
    isOpen,
    onClose,
    data,
}) => {
    const [file, setFile] = useState<File | null>(null);
    const [uploadDate, setUploadDate] = useState<string>("");
    const [formState, setFormState] = useState<FormState>({
        id_jadwal_angsuran: "",
        id_kartu_angsuran: "",
        tanggal_bayar: "",
        upload_bukti_bayar: null,
    });
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        id_jadwal_angsuran: null,
        id_kartu_angsuran: null,
        tanggal_bayar: null,
        upload_bukti_bayar: null,
    });
    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    useEffect(() => {
        if (data) {
            setFormState((prevState) => ({
                ...prevState,
                id_jadwal_angsuran: data[0].id,
                id_kartu_angsuran: data[0].id_kartu_angsuran,
                // tanggal_bayar: data.tanggal_bayar || prevState.tanggal_bayar,
                // upload_bukti_bayar: data.upload_bukti_bayar || prevState.upload_bukti_bayar,
            }));
        }
    }, [data]);

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_bukti_bayar: selectedFiles, // Update the upload_files in the state
        }));
    };

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUploadDate(e.target.value);
    };

    const handleChange =
        (key: keyof FormState) => async (value: string | number) => {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        };

    const handleSave = () => {
        if (!file) {
            alert("Please select a file.");
            return;
        }
        if (!uploadDate) {
            alert("Please select a date.");
            return;
        }

        // For demonstration purposes, log data to the console
        console.log("File:", file.name);
        console.log("Upload Date:", uploadDate);

        // Reset form
        setFile(null);
        setUploadDate("");

        // Close the modal using Bootstrap
        // const modalElement = document.getElementById("uploadModal");
        // if (modalElement) {
        //   const modalInstance = window.bootstrap.Modal.getInstance(modalElement);
        //   modalInstance?.hide();
        // }
    };

    return (
        <>
            <div
                className={`modal fade ${isOpen ? "show d-block" : ""}`}
                tabIndex={-1}
            >
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="uploadModalLabel">
                                Upload Bukti Bayar
                            </h5>
                            {/* <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button> */}
                        </div>
                        <div className="modal-body">
                            <form>
                                {/* File Upload Field */}
                                <div className="mb-3 col-12 text-left">
                                    <FileInputForms
                                        label="File Bukti Pembayaran "
                                        placeholder={"Masukkan bukti bayar"}
                                        onChange={handleFileChange}
                                        required={true}
                                        acceptTypes="pdf"
                                        errorMessage={errors.upload_bukti_bayar}
                                    />
                                </div>

                                {/* Tanggal Upload Field */}
                                <div className="mb-3  col-6 text-left">
                                    <InputForm
                                        type="date"
                                        label="Tanggal Pembayaran"
                                        placeholder="Masukkan tanggal pembayaran"
                                        name="tanggal_bayar"
                                        onChange={handleChange("tanggal_bayar")}
                                        value={formState.tanggal_bayar}
                                        required={true}
                                        errorMessage={errors.tanggal_bayar}
                                    />
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                                onClick={onClose}
                            >
                                Batal
                            </button>
                            {/* <button
                type="button"
                className="btn btn-primary"
                onClick={handleSave}
              >
                Simpan
              </button> */}
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.UploadBuktiBayar}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "tanggal_bayar",
                                    "upload_bukti_bayar",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default UploadModal;
