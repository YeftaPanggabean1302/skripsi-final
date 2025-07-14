import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import React, { useState } from "react";
import axios from "axios";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "../../Forms/TextAreaForm";
import Swal from "sweetalert2";

interface ApproveButtonProps {
    addClass?: string;
    proposalId?: number; // <-- add this prop for clarity
}

const ApproveButton = ({ addClass, proposalId }: ApproveButtonProps) => {
    const [showModal, setShowModal] = useState(false);
    const [alasan, setAlasan] = useState(
        "Sesuai Kriteria Dan Dapat Dilanjutkan",
    );
    const [status, setStatus] = useState("");
    const [extraReason, setExtraReason] = useState("");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{
        status?: string;
        extraReason?: string;
    }>({});

    const handleClick = () => {
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setStatus("");
        setExtraReason("");
        setErrors({});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: { status?: string; extraReason?: string } = {};

        if (!status) {
            newErrors.status = '"Status Lembaga Penerima Bantuan" Dibutuhkan';
        }
        if (status === "2" && !extraReason) {
            newErrors.extraReason = '"Alasan" Dibutuhkan';
        }
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        setLoading(true);

        try {
            const id = proposalId;

            if (!id) throw new Error("Proposal ID tidak ditemukan");

            await axios.post(
                `${EndPointRouteTJSL.ProposalChangeStatus}/${id}/${status}`,
                {
                    status_proposal: 5,
                    alasan,
                    extraReason: status === "2" ? extraReason : undefined,
                },
                {
                    headers: { "Content-Type": "application/json" },
                },
            );
            setShowModal(false);
            setStatus("");
            setExtraReason("");
            setErrors({});
            // Show Swal and refresh page
            Swal.fire({
                title: "Berhasil!",
                text: "Status proposal berhasil diperbarui.",
                icon: "success",
                showConfirmButton: false,
                allowEscapeKey: false,
                allowOutsideClick: false,
                timer: 2000,
                timerProgressBar: true,
            }).then(() => {
                window.dispatchEvent(new CustomEvent("proposal:statusChanged"));
            });
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                type="button"
                className={`btn btn-primary ${addClass}`}
                onClick={handleClick}
                style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    background: "#007BC8",
                }}
            >
                <svg
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginRight: "10px" }}
                >
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M13.3614 0.406401C13.5489 0.593929 13.6542 0.848237 13.6542 1.1134C13.6542 1.37857 13.5489 1.63287 13.3614 1.8204L5.86608 9.31573C5.76703 9.41481 5.64943 9.4934 5.52 9.54702C5.39057 9.60064 5.25184 9.62824 5.11175 9.62824C4.97165 9.62824 4.83292 9.60064 4.7035 9.54702C4.57407 9.4934 4.45647 9.41481 4.35741 9.31573L0.633413 5.5924C0.537903 5.50015 0.461721 5.38981 0.409312 5.26781C0.356903 5.1458 0.329317 5.01458 0.328163 4.8818C0.327009 4.74902 0.352311 4.61734 0.402592 4.49445C0.452873 4.37155 0.527126 4.2599 0.621018 4.16601C0.714911 4.07211 0.826563 3.99786 0.949459 3.94758C1.07236 3.8973 1.20404 3.872 1.33681 3.87315C1.46959 3.8743 1.60081 3.90189 1.72282 3.9543C1.84482 4.00671 1.95517 4.08289 2.04741 4.1784L5.11141 7.2424L11.9467 0.406401C12.0396 0.313475 12.1499 0.239758 12.2712 0.189463C12.3926 0.139168 12.5227 0.113281 12.6541 0.113281C12.7855 0.113281 12.9155 0.139168 13.0369 0.189463C13.1583 0.239758 13.2685 0.313475 13.3614 0.406401Z"
                        fill="white"
                    />
                </svg>
                Setujui
            </button>

            {showModal && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        width: "100vw",
                        height: "100vh",
                        background: "rgba(0,0,0,0.3)",
                        zIndex: 9999,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <div
                        style={{
                            background: "#fff",
                            borderRadius: "16px",
                            width: "650px",
                            maxWidth: "90vw",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                            padding: "0",
                        }}
                    >
                        <form onSubmit={handleSubmit}>
                            <div
                                style={{
                                    borderBottom: "1px solid #eee",
                                    padding: "24px 24px 0 24px",
                                }}
                            >
                                <div
                                    style={{
                                        fontWeight: 700,
                                        fontSize: "20px",
                                        color: "#175D9C",
                                    }}
                                >
                                    Beri Alasan Persetujuan Proposal
                                </div>
                            </div>
                            <div style={{ padding: "24px" }}>
                                {/* Alasan Persetujuan Proposal */}
                                <div style={{ marginBottom: "18px" }}>
                                    <InputForm
                                        name="alasan"
                                        label="Alasan Persetujuan Proposal"
                                        value={alasan}
                                        onChange={(val) =>
                                            setAlasan(String(val))
                                        }
                                        readOnly
                                        required
                                        errorMessage={undefined}
                                        className=""
                                        addClassLabel=""
                                    />
                                </div>
                                {/* Status Lembaga Penerima Bantuan */}
                                <div>
                                    <SelectForm
                                        label="Status Lembaga Penerima Bantuan"
                                        value={status}
                                        onChange={(val) => {
                                            setStatus(val as string);
                                            setErrors((prev) => ({
                                                ...prev,
                                                status: undefined,
                                            }));
                                        }}
                                        required
                                        items={[
                                            {
                                                value: "1",
                                                label: "Dapat Dipercaya",
                                            },
                                            {
                                                value: "2",
                                                label: "Dicek Lebih Lanjut",
                                            },
                                        ]}
                                        errorMessage={errors.status}
                                        placeholderOptions="Pilih persetujuan proposal"
                                    />
                                </div>
                                {/* Alasan Dicek Lebih Lanjut */}
                                {status === "2" && (
                                    <div style={{ marginTop: "18px" }}>
                                        <TextAreaForm
                                            name="extraReason"
                                            label="Alasan Dicek Lebih Lanjut"
                                            placeholder="Masukkan alasan dicek lebih lanjut"
                                            value={extraReason}
                                            onChange={(val) => {
                                                setExtraReason(val as string);
                                                setErrors((prev) => ({
                                                    ...prev,
                                                    extraReason: undefined,
                                                }));
                                            }}
                                            required
                                            errorMessage={errors.extraReason}
                                        />
                                    </div>
                                )}
                            </div>
                            <div
                                style={{
                                    borderTop: "1px solid #eee",
                                    padding: "16px 24px",
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    borderBottomLeftRadius: "16px",
                                    borderBottomRightRadius: "16px",
                                    background: "#fff",
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    disabled={loading}
                                    style={{
                                        background: "#F44336",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "8px",
                                        padding: "10px 28px",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        marginRight: "12px",
                                        cursor: loading
                                            ? "not-allowed"
                                            : "pointer",
                                        opacity: loading ? 0.7 : 1,
                                    }}
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    style={{
                                        background: "#175D9C",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "8px",
                                        padding: "10px 28px",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        cursor: loading
                                            ? "not-allowed"
                                            : "pointer",
                                        opacity: loading ? 0.7 : 1,
                                    }}
                                >
                                    {loading ? "Mengirim..." : "Kirim"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default ApproveButton;
