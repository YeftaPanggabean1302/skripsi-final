import React, { useState } from "react";
import axios from "axios";

import Swal from "sweetalert2";
import Modal from "../../Modal/Modal";
import DragnDropFileInputForm from "../../Forms/DragnDropFileInputForm";
import SelectForm from "../../Forms/SelectForms";
import { set } from "lodash";

interface UpdateStatusButtonProps {
    url: string;
    statuses?: [];
    addClass?: string;
    onSuccess?: (imported: any) => void;
}

const UpdateStatusButton: React.FC<UpdateStatusButtonProps> = ({
    url,
    statuses = [],
    addClass = "",
    onSuccess = () => {},
}) => {
    const [error, setError] = useState("");
    const [status, setStatus] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleUpdate = async () => {
        if (!status) {
            setError('"Status Lembaga Penerima Bantuan" dibutuhkan.');
            return;
        }
        setLoading(true);
        try {
            const response = await axios.post(url, {
                status: status,
            });
            setError("");
            onSuccess(response.data); // Pass response data as argument
            setShowModal(false); // Close the modal after successful upload
            Swal.fire({
                icon: "success",
                title: "Status Berhasil Diupdate",
                showConfirmButton: false,
                timer: 1500,
            });
        } catch (err) {
            setError("Gagal mengupdate status lembaga penerima bantuan.");
            console.error(err);
            setShowModal(false); // Close the modal on error
            Swal.fire({
                icon: "error",
                title: "Gagal Mengupdate Status",
                showConfirmButton: false,
                timer: 1500,
            });
        } finally {
            setLoading(false);
        }
    };

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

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
                </svg>{" "}
                Update Status Lembaga
            </button>

            <Modal
                title={"Update Status Lembaga Penerima Bantuan"}
                isOpen={showModal}
                onClose={handleCloseModal}
                addClassTitle="text-primary-tjsl"
                addClass="modal-dialog-centered"
            >
                <div
                    tabIndex={0}
                    style={{
                        maxHeight: "70vh",
                        overflowY: "hidden",
                        overflowX: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        transition: "overflow 0.2s",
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
                    <SelectForm
                        label="Status Lembaga Penerima Bantuan"
                        placeholderOptions="Pilih status lembaga penerima bantuan"
                        addClass="mb-3"
                        items={statuses}
                        onChange={setStatus}
                        required={true}
                        value={status}
                        errorMessage={error}
                    />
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
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    className={`btn btn-primary-tjsl fs-8`}
                                    onClick={handleUpdate}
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
                </div>
            </Modal>
        </div>
    );
};

export default UpdateStatusButton;
