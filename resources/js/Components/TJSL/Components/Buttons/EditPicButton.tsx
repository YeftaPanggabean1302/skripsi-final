import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import SelectForm from "../Forms/SelectForms";
import InputForm from "../Forms/InputForms";
import Modal from "../Modal/Modal";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";

interface PicOption {
    id: number;
    name: string;
}

interface EditPicButtonProps {
    url: string;
    picOptions: PicOption[];
    currentPic: string;
    addClass?: string;
    onSuccess?: (imported: any) => void;
}

const EditPicButton: React.FC<EditPicButtonProps> = ({
    url,
    currentPic,
    addClass = "",
    onSuccess = () => {},
}) => {
    const [showModal, setShowModal] = useState(false);
    const [newPic, setNewPic] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [picOptions, setPicOptions] = useState<PicOption[]>([]);

    useEffect(() => {
        if (showModal) {
            axios.get(EndPointRouteTJSL.FSAGetPicName).then((res) => {
                setPicOptions(res.data);
            });
        }
    }, [showModal]);
    const handleShowModal = () => {
        setShowModal(true);
        setNewPic("");
    };
    const handleCloseModal = () => {
        setShowModal(false);
        setError("");
        setNewPic("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPic) {
            setError('"PIC Baru" dibutuhkan');
            return;
        }
        setLoading(true);
        setError("");
        try {
            const response = await axios.post(url, {
                users_pic_id: newPic,
            });
            onSuccess(response.data);
            setShowModal(false);
            Swal.fire({
                icon: "success",
                title: "PIC berhasil diupdate",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didClose: () => {
                    window.location.reload();
                },
            });
        } catch (err) {
            setError("Gagal mengupdate PIC. Coba lagi.");
            Swal.fire({
                icon: "error",
                title: "Gagal update PIC",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <button
                type="button"
                className={`btn btn-primary ${addClass}`}
                style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    background: "#00A1A5",
                    borderColor: "#00A1A5",
                }}
                onClick={handleShowModal}
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 30 26"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M20.71 7.04006C21.1 6.65006 21.1 6.00006 20.71 5.63006L18.37 3.29006C18 2.90006 17.35 2.90006 16.96 3.29006L15.12 5.12006L18.87 8.87006M3 17.2501V21.0001H6.75L17.81 9.93006L14.06 6.18006L3 17.2501Z"
                        fill="white"
                    />
                </svg>
                Edit PIC PT.SMI
            </button>

            <Modal
                title={"Edit PIC PT.SMI"}
                isOpen={showModal}
                onClose={handleCloseModal}
                addClassTitle="text-primary-tjsl"
                addClass="modal-dialog-centered"
                addStyle={{ maxWidth: "680px" }}
            >
                <div
                    tabIndex={0}
                    className="px-1"
                    style={{
                        maxHeight: "70vh",
                        overflowY: "hidden",
                        overflowX: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        transition: "overflow 0.2s",
                        padding: "0 10px",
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
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <InputForm
                                label="PIC Sebelumnya"
                                type="text"
                                value={currentPic}
                                readOnly={true}
                                required
                                name=""
                            />
                        </div>
                        <div className="form-group">
                            <SelectForm
                                errorMessage={error}
                                label="PIC Baru"
                                placeholderOptions="Pilih PIC Baru"
                                addClass="mb-3"
                                value={newPic}
                                onChange={(value: string) => setNewPic(value)}
                                required
                                items={picOptions.map((pic) => ({
                                    value: pic.id.toString(),
                                    label: pic.name,
                                }))}
                            />
                        </div>

                        <div
                            className="dropdown-divider"
                            style={{
                                borderTop: "1px solid #C6C6C9",
                            }}
                        ></div>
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
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary-tjsl fs-8"
                                        disabled={loading}
                                        style={{
                                            borderRadius: "8px",
                                            minWidth: "120px",
                                            minHeight: "40px",
                                        }}
                                    >
                                        Kirim
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </Modal>
        </div>
    );
};

export default EditPicButton;
