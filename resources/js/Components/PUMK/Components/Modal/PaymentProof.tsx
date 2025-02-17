import React, { useEffect, useState } from "react";
import { SubmitButton } from "../Buttons/SubmitButton";
import InputForm from "../Forms/InputForms";
import FileInputForms from "../Forms/FileInputForms";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";

interface ModalTableProps {
    onClose: () => void;
    data: any;
}

interface FormState {
    id_jadwal_angsuran: string;
    id_kartu_angsuran: string;
    tanggal_bayar: string;
    upload_bukti_bayar: File[] | null;
}

const PaymentProof = ({ onClose, data = {} }: ModalTableProps) => {
    const [formState, setFormState] = useState<FormState>({
        id_jadwal_angsuran: "",
        id_kartu_angsuran: "",
        tanggal_bayar: "",
        upload_bukti_bayar: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        id_jadwal_angsuran: null,
        tanggal_bayar: null,
        upload_bukti_bayar: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_bukti_bayar: selectedFiles, // Update the upload_files in the state
        }));
    };

    const handleChange =
        (key: keyof FormState) => async (value: string | number) => {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        };

    useEffect(() => {
        if (data) {
            setFormState((prevState) => ({
                ...prevState,
                id_jadwal_angsuran: data.id_jadwal_angsuran || 0,
                id_kartu_angsuran: data.id_kartu_angsuran || 0,
                tanggal_bayar: data.tanggal_bayar || "",
                upload_bukti_bayar: data.upload_bukti_bayar || null,
            }));
        }
    }, [data]);

    return (
        <>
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
                    style={{ borderRadius: "8px" }}
                >
                    Batal
                </button>
                <SubmitButton
                    data={{
                        form: formState,
                        status: "selesai",
                        id: formState.id_jadwal_angsuran,
                    }}
                    url={EndPointRoutePumk.UploadBuktiBayar}
                    addClass="ml-2"
                    setFieldError={setFieldError}
                    requiredFields={["tanggal_bayar", "upload_bukti_bayar"]}
                />
            </div>
        </>
    );
};

export default PaymentProof;
