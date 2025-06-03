import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import Modal from "../../Modal/Modal";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";

interface PicOption {
    id: number;
    name: string;
}

interface EditPicButtonProps {
    url: string;
    picOptions: [];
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
                console.log("PIC Options:", res.data); // Tambahkan ini
                setPicOptions(res.data);
            });
        }
    }, [showModal]);
    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => {
        setShowModal(false);
        setError("");
        setNewPic("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPic) {
            setError("PIC Baru wajib dipilih.");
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
                timer: 1500,
            });
        } catch (err) {
            setError("Gagal mengupdate PIC. Coba lagi.");
            Swal.fire({
                icon: "error",
                title: "Gagal update PIC",
                showConfirmButton: false,
                timer: 1500,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <button
                type="button"
                className={`btn btn-info ${addClass}`}
                style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    background: "#00A1A5",
                    borderColor: "#00A1A5",
                }}
                onClick={handleShowModal}
            >
                Edit PIC PT SMI
            </button>

            <Modal
                title={"Edit PIC PT.SMI"}
                isOpen={showModal}
                onClose={handleCloseModal}
                addClassTitle="text-primary-tjsl"
                addClass="modal-dialog-centered"
            >
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label>PIC Sebelumnya</label>
                            <input
                                type="text"
                                className="form-control"
                                value={currentPic}
                                disabled
                            />
                        </div>
                        <div className="form-group">
                            <label>PIC Baru</label>
                            <select
                                className="form-control"
                                value={newPic}
                                onChange={(e) => setNewPic(e.target.value)}
                                required
                            >
                                <option value="">Pilih PIC baru</option>
                                {picOptions.map((pic) => (
                                    <option key={pic.id} value={pic.id}>
                                        {pic.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {error && (
                            <div className="alert alert-danger py-2">
                                {error}
                            </div>
                        )}
                    </div>
                    <div className="modal-footer">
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
                            {loading ? "Menyimpan..." : "Kirim"}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default EditPicButton;
